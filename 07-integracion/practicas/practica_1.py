"""Práctica 1: guardar y leer con PyMongo.

Guarda un pedido en la colección `practicas_pedidos` con el importe como
`Decimal128` y léelo de vuelta por su identificador. El pedido lleva el
cliente y una línea, como en la lección de PyMongo, pero es uno nuevo.

Usa `MongoClient` como en la lección: abre el cliente con `with`, guarda
con `insert_one` y lee con `find_one`. El importe se crea a partir de un
texto: `Decimal128("29.90")`.

Rellena las funciones donde pone `raise NotImplementedError` y ejecuta:

    uv run python 07-integracion/practicas/practica_1.py

Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
solución está en soluciones/practica_1_resuelta.py.
"""

import os

from bson.decimal128 import Decimal128
from pymongo import MongoClient

URI = os.environ.get("MONGODB_URI", "mongodb://localhost:27017/?directConnection=true")


def preparar() -> None:
    """Deja la colección de prácticas vacía."""
    with MongoClient(URI, serverSelectionTimeoutMS=5000) as cliente:
        cliente.brujula.practicas_pedidos.drop()


def guardar_pedido(coleccion) -> int:
    """Guarda el pedido 9001 y devuelve su identificador."""
    raise NotImplementedError


def leer_total(coleccion, pedido_id: int) -> str:
    """El total del pedido, como texto decimal."""
    raise NotImplementedError


if __name__ == "__main__":
    preparar()
    with MongoClient(URI) as cliente:
        coleccion = cliente.brujula.practicas_pedidos
        assert guardar_pedido(coleccion) == 9001, "El pedido debería guardarse con _id 9001"
        assert leer_total(coleccion, 9001) == "29.90", "El total debería ser 29.90"
        assert coleccion.count_documents({}) == 1, "Debería haber un solo pedido"
    print("Práctica superada: el pedido se guarda y se lee con PyMongo.")
