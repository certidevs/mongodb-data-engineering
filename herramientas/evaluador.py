"""Evaluador de colecciones: comprueba expectativas y deja un informe.

Sirve para responder a una pregunta sencilla tras una carga: ¿quedaron
los datos como esperabas? Cada `comprobar` cuenta los documentos de un
filtro y los compara con el número esperado; al final, `informe()` resume
todo en texto listo para guardar. Funciona con cualquier objeto que tenga
`count_documents`, así que las pruebas usan una colección falsa.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Protocol


class Coleccion(Protocol):
    def count_documents(self, filtro: dict[str, Any]) -> int: ...


@dataclass
class Resultado:
    nombre: str
    esperado: int
    obtenido: int

    @property
    def ok(self) -> bool:
        return self.esperado == self.obtenido


@dataclass
class Evaluador:
    """Registra comprobaciones sobre una colección y produce un informe."""

    coleccion: Coleccion
    resultados: list[Resultado] = field(default_factory=list)

    def comprobar(self, nombre: str, filtro: dict[str, Any], esperado: int) -> bool:
        """Cuenta los documentos de `filtro` y los compara con `esperado`."""
        obtenido = self.coleccion.count_documents(filtro)
        self.resultados.append(Resultado(nombre, esperado, obtenido))
        return obtenido == esperado

    @property
    def pasaron(self) -> bool:
        """True solo si hay al menos una comprobación y todas cumplen."""
        return bool(self.resultados) and all(r.ok for r in self.resultados)

    def informe(self) -> str:
        """Resume las comprobaciones en texto, una línea por cada una."""
        lineas = ["Informe de comprobación", "===================="]
        for r in self.resultados:
            marca = "OK" if r.ok else "FALLO"
            lineas.append(f"[{marca}] {r.nombre}: esperado {r.esperado}, obtenido {r.obtenido}")
        lineas.append("")
        lineas.append("Resultado: " + ("todo correcto" if self.pasaron else "hay fallos"))
        return "\n".join(lineas) + "\n"

    def escribir_informe(self, ruta: Path) -> None:
        """Guarda el informe en `ruta`."""
        Path(ruta).write_text(self.informe(), encoding="utf-8")
