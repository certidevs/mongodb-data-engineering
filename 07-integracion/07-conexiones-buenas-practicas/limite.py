import os
import time

import pymongo
from pymongo import MongoClient
from pymongo.errors import PyMongoError

uri = os.environ.get("MONGODB_URI", "mongodb://localhost:27017/?directConnection=true")
# Diez productos y 100 ms de JavaScript en cada uno: alrededor de un segundo
LENTA = {"_id": {"$lte": 110},
         "$where": "var fin = Date.now() + 100; while (Date.now() < fin) {} return true"}

with MongoClient(uri) as cliente:
    productos = cliente.brujula.productos
    productos.find_one({"_id": 101})  # abre la conexión
    inicio = time.perf_counter()
    try:
        with pymongo.timeout(0.3):
            productos.find(LENTA).to_list()
    except PyMongoError as error:
        print(type(error).__name__, "· es un timeout:", error.timeout)
    print(f"Tardó {(time.perf_counter() - inicio) * 1000:.0f} ms")
