import csv
from itertools import batched

from bson.decimal128 import Decimal128
from pymongo import MongoClient, UpdateOne

from conexion import URI


def operacion(fila):
    return UpdateOne(
        {"_id": int(fila["producto_id"])},
        {"$set": {"nombre": fila["producto"], "precio": Decimal128(fila["precio"])}},
        upsert=True,
    )


with MongoClient(URI) as cliente:
    catalogo = cliente.brujula.catalogo_web
    with open("datos/productos.csv", newline="", encoding="utf-8") as fichero:
        filas = list(csv.DictReader(fichero))

    nuevos = cambiados = 0
    for lote in batched(filas, 12):
        resultado = catalogo.bulk_write([operacion(fila) for fila in lote])
        nuevos += len(resultado.upserted_ids)
        cambiados += resultado.modified_count
    print(f"Filas: {len(filas)} · nuevos: {nuevos} · modificados: {cambiados}")
    print("Documentos en catalogo_web:", catalogo.count_documents({}))
