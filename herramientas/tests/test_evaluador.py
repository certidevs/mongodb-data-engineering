from herramientas.evaluador import Evaluador


class ColeccionFalsa:
    def __init__(self, conteos):
        self.conteos = conteos

    def count_documents(self, filtro):
        return self.conteos.get(str(sorted(filtro.items())), 0)


def test_comprobaciones_que_cumplen():
    evaluador = Evaluador(ColeccionFalsa({str(sorted({"canal": "Web"}.items())): 1824}))
    assert evaluador.comprobar("Pedidos por la web", {"canal": "Web"}, 1824)
    assert evaluador.pasaron
    assert "[OK] Pedidos por la web: esperado 1824, obtenido 1824" in evaluador.informe()
    assert "Resultado: todo correcto" in evaluador.informe()


def test_un_fallo_marca_el_informe():
    evaluador = Evaluador(ColeccionFalsa({}))
    assert not evaluador.comprobar("Pedidos pendientes", {"estado": "Pendiente"}, 12)
    assert not evaluador.pasaron
    assert "[FALLO] Pedidos pendientes: esperado 12, obtenido 0" in evaluador.informe()
    assert "Resultado: hay fallos" in evaluador.informe()


def test_sin_comprobaciones_no_pasa():
    assert not Evaluador(ColeccionFalsa({})).pasaron


def test_escribe_el_informe(tmp_path):
    evaluador = Evaluador(ColeccionFalsa({}))
    evaluador.comprobar("Productos", {}, 36)
    ruta = tmp_path / "informe.txt"
    evaluador.escribir_informe(ruta)
    assert ruta.read_text(encoding="utf-8") == evaluador.informe()
