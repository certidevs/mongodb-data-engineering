"""Cliente de MongoDB con reintentos acotados y registro.

Un arranque de Docker tarda en responder y un programa que se cae en el
primer intento no sirve para un pipeline. `ClienteMongo` prueba a conectar
varias veces con espera creciente, solo ante errores transitorios, y deja
constancia de cada intento en el registro. La fábrica de clientes se
inyecta, así que las pruebas usan un cliente falso y no necesitan servidor.
"""

from __future__ import annotations

import logging
import time
from collections.abc import Callable
from typing import Any, TypeVar

T = TypeVar("T")


class ClienteMongo:
    """Abre un cliente con reintentos y lo cierra al salir del bloque."""

    def __init__(
        self,
        crear_cliente: Callable[[], Any],
        *,
        intentos: int = 3,
        espera_base: float = 0.5,
        errores_reintentables: tuple[type[Exception], ...] = (ConnectionError, TimeoutError),
        dormir: Callable[[float], None] = time.sleep,
        logger: logging.Logger | None = None,
    ) -> None:
        if intentos < 1:
            raise ValueError("intentos debe ser al menos uno")
        if espera_base < 0:
            raise ValueError("espera_base no puede ser negativa")
        if not errores_reintentables:
            raise ValueError("indica al menos un error reintentable")
        self._crear_cliente = crear_cliente
        self._intentos = intentos
        self._espera_base = espera_base
        self._errores = errores_reintentables
        self._dormir = dormir
        self._logger = logger or logging.getLogger("cliente_mongo")
        self._cliente: Any = None

    def conectar(self) -> Any:
        """Devuelve el cliente, reintentando solo los errores transitorios."""
        ultimo: Exception | None = None
        for intento in range(1, self._intentos + 1):
            try:
                self._cliente = self._crear_cliente()
                self._logger.info("Cliente conectado (intento %d)", intento)
                return self._cliente
            except self._errores as error:
                ultimo = error
                self._logger.warning(
                    "Intento %d de %d falló: %s", intento, self._intentos, error)
                if intento < self._intentos:
                    self._dormir(self._espera_base * 2 ** (intento - 1))
        raise ConnectionError(
            f"No se pudo conectar tras {self._intentos} intentos") from ultimo

    def cerrar(self) -> None:
        """Cierra el cliente si está abierto."""
        if self._cliente is not None:
            self._cliente.close()
            self._logger.info("Cliente cerrado")
            self._cliente = None

    def coleccion(self, base: str, nombre: str) -> Any:
        """Devuelve una colección, conectando antes si hace falta."""
        if self._cliente is None:
            self.conectar()
        return self._cliente[base][nombre]

    def __enter__(self) -> "ClienteMongo":
        self.conectar()
        return self

    def __exit__(self, *exc: Any) -> None:
        self.cerrar()
