import sys
from datetime import datetime, timezone

from bson.decimal128 import Decimal128
from pymongo import MongoClient

from conexion import URI

cuantos = int(sys.argv[1]) if len(sys.argv) > 1 else 1

with MongoClient(URI) as cliente:
    db = cliente.brujula
    for comprador in db.clientes.find().sort("_id", 1).limit(cuantos):
        resultado = db.pedidos.insert_one({
            "fecha": datetime.now(timezone.utc),
            "canal": "Web",
            "estado": "Pendiente",
            "cliente": {"_id": comprador["_id"], "nombre": comprador["nombre"]},
            "total": Decimal128("129.90"),
        })
        print("Guardado:", resultado.inserted_id, "de", comprador["nombre"])
