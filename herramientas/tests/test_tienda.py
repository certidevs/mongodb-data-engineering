from herramientas.app import tienda


class CursorFalso:
    def __init__(self, docs):
        self._docs = docs

    def sort(self, *args):
        return self

    def __iter__(self):
        return iter(self._docs)


def cumple(doc, filtro):
    for clave, valor in filtro.items():
        actual = doc
        for parte in clave.split("."):
            actual = actual.get(parte, {}) if isinstance(actual, dict) else None
        if actual != valor:
            return False
    return True


class ColeccionFalsa:
    def __init__(self, docs):
        self._docs = docs

    def find_one(self, filtro):
        for doc in self._docs:
            if cumple(doc, filtro):
                return doc
        return None

    def find(self, filtro):
        return CursorFalso([d for d in self._docs if cumple(d, filtro)])

    def aggregate(self, pipeline):
        return CursorFalso([{"_id": "Web", "pedidos": 2, "importe": 100}])


class BaseFalsa:
    def __init__(self):
        self.productos = ColeccionFalsa([{"_id": 101, "nombre": "Botas Aneto"}])
        self.pedidos = ColeccionFalsa([
            {"_id": 1, "cliente": {"_id": 7}, "canal": "Web"},
            {"_id": 2, "cliente": {"_id": 8}, "canal": "Tienda"},
            {"_id": 3, "cliente": {"_id": 7}, "canal": "Web"},
        ])


def test_buscar_producto_existente():
    assert tienda.buscar_producto(BaseFalsa(), 101)["nombre"] == "Botas Aneto"


def test_buscar_producto_inexistente():
    assert tienda.buscar_producto(BaseFalsa(), 999) is None


def test_pedidos_de_cliente():
    assert [p["_id"] for p in tienda.pedidos_de_cliente(BaseFalsa(), 7)] == [1, 3]


def test_resumen_por_canal():
    fila = tienda.resumen_por_canal(BaseFalsa())[0]
    assert fila == {"_id": "Web", "pedidos": 2, "importe": 100}
