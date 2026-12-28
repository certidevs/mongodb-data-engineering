"""Solución de la práctica 2: actualizar y devolver el nuevo documento."""

import os

from bson.decimal128 import Decimal128
from pymongo import MongoClient, ReturnDocument

URI = os.environ.get("MONGODB_URI", "mongodb://localhost:27017/?directConnection=true")


def preparar() -> None:
    """Deja un pedido pendiente en la colección de prácticas."""
    with MongoClient(URI, serverSelectionTimeoutMS=5000) as cliente:
        coleccion = cliente.brujula.practicas_pedidos
        coleccion.drop()
        coleccion.insert_one({
            "_id": 9001, "canal": "Web", "estado": "Pendiente",
            "total": Decimal128("29.90"),
        })


def enviar_pedido(coleccion) -> str:
    """Pasa el pedido 9001 a "Enviado" y devuelve el estado del nuevo."""
    actualizado = coleccion.find_one_and_update(
        {"_id": 9001}, {"$set": {"estado": "Enviado"}},
        return_document=ReturnDocument.AFTER)
    return actualizado["estado"]


if __name__ == "__main__":
    preparar()
    with MongoClient(URI) as cliente:
        coleccion = cliente.brujula.practicas_pedidos
        assert enviar_pedido(coleccion) == "Enviado", "Debería devolver el estado nuevo"
        assert coleccion.find_one({"_id": 9001})["estado"] == "Enviado", "El cambio debería quedar guardado"
    print("Práctica superada: la actualización devuelve el documento nuevo.")
