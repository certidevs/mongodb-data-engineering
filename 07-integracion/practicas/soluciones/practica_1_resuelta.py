"""Solución de la práctica 1: guardar y leer con PyMongo."""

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
    pedido = {
        "_id": 9001,
        "canal": "Web",
        "estado": "Pendiente",
        "cliente": {"_id": 24, "nombre": "Martín Marín", "ciudad": "Barcelona"},
        "lineas": [{"producto_id": 131, "nombre": "Bastones Veleta",
                    "unidades": 1, "precio": Decimal128("29.90"), "descuento": 0}],
        "total": Decimal128("29.90"),
    }
    return coleccion.insert_one(pedido).inserted_id


def leer_total(coleccion, pedido_id: int) -> str:
    """El total del pedido, como texto decimal."""
    return coleccion.find_one({"_id": pedido_id})["total"].to_decimal().__str__()


if __name__ == "__main__":
    preparar()
    with MongoClient(URI) as cliente:
        coleccion = cliente.brujula.practicas_pedidos
        assert guardar_pedido(coleccion) == 9001, "El pedido debería guardarse con _id 9001"
        assert leer_total(coleccion, 9001) == "29.90", "El total debería ser 29.90"
        assert coleccion.count_documents({}) == 1, "Debería haber un solo pedido"
    print("Práctica superada: el pedido se guarda y se lee con PyMongo.")
