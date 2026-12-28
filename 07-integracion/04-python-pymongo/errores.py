from pymongo import MongoClient
from pymongo.errors import BulkWriteError, DuplicateKeyError, ServerSelectionTimeoutError

from conexion import URI

with MongoClient(URI) as cliente:
    resenas = cliente.brujula.resenas
    try:
        resenas.insert_one({"_id": 1, "texto": "Repetida"})
    except DuplicateKeyError as error:
        print("DuplicateKeyError, código", error.code)

    lote = [{"_id": 900, "texto": "Bien"}, {"_id": 1, "texto": "Repetida"},
            {"_id": 901, "texto": "Muy bien"}]
    try:
        resenas.insert_many(lote, ordered=False)
    except BulkWriteError as error:
        print("BulkWriteError: guardadas", error.details["nInserted"],
              "· falló la posición", error.details["writeErrors"][0]["index"])
    resenas.delete_many({"_id": {"$in": [900, 901]}})

with MongoClient("mongodb://localhost:1", serverSelectionTimeoutMS=2000) as cliente:
    try:
        cliente.admin.command("ping")
    except ServerSelectionTimeoutError as error:
        print("ServerSelectionTimeoutError:", str(error).split(" (")[0])
