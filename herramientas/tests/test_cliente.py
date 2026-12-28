import pytest

from herramientas.cliente import ClienteMongo


class ClienteFalso:
    def __init__(self):
        self.cerrado = False

    def close(self):
        self.cerrado = True


def fabrica_fallando(veces):
    """Devuelve una fábrica que falla `veces` y luego entrega un cliente."""
    llamadas = {"n": 0}

    def crear():
        llamadas["n"] += 1
        if llamadas["n"] <= veces:
            raise ConnectionError("sin servidor todavía")
        return ClienteFalso()

    return crear


def test_conecta_a_la_primera_vez():
    cliente = ClienteMongo(fabrica_fallando(0), dormir=lambda s: None)
    assert isinstance(cliente.conectar(), ClienteFalso)


def test_reintenta_ante_errores_transitorios():
    esperas = []
    cliente = ClienteMongo(fabrica_fallando(2), intentos=3, espera_base=0.5,
                           dormir=esperas.append)
    assert isinstance(cliente.conectar(), ClienteFalso)
    assert esperas == [0.5, 1.0]


def test_agota_los_intentos_y_falla():
    cliente = ClienteMongo(fabrica_fallando(5), intentos=3, dormir=lambda s: None)
    with pytest.raises(ConnectionError, match="tras 3 intentos"):
        cliente.conectar()


def test_no_reintenta_errores_permanentes():
    def crear():
        raise ValueError("URI incorrecta")

    cliente = ClienteMongo(crear, intentos=3, dormir=lambda s: None)
    with pytest.raises(ValueError):
        cliente.conectar()


def test_el_bloque_con_cierra_el_cliente():
    creado = ClienteFalso()
    with ClienteMongo(lambda: creado, dormir=lambda s: None) as cliente:
        assert cliente.conectar() is creado
    assert creado.cerrado


def test_parametros_invalidos():
    with pytest.raises(ValueError):
        ClienteMongo(lambda: None, intentos=0)
    with pytest.raises(ValueError):
        ClienteMongo(lambda: None, espera_base=-1)
