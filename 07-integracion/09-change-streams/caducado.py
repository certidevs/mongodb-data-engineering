import os
import time

from pymongo import MongoClient
from pymongo.errors import OperationFailure

uri = os.environ.get("MONGODB_URI_OPLOG",
                     "mongodb://localhost:27018/?directConnection=true")

with MongoClient(uri) as cliente:
    while not cliente.admin.command("hello")["isWritablePrimary"]:
        time.sleep(1)
    db = cliente.brujula
    with db.pedidos.watch() as cambios:
        db.pedidos.insert_one({"cliente": "Ana"})
        token = cambios.next()["_id"]
    print("Token guardado")

    oplog = cliente.local["oplog.rs"]
    primera = oplog.find_one(sort=[("$natural", 1)])["ts"]
    megas = 0
    while oplog.find_one(sort=[("$natural", 1)])["ts"] <= primera and megas < 200:
        db.relleno.insert_many([{"datos": "x" * 100_000} for _ in range(10)])
        megas += 1
        time.sleep(0.1)
    print(f"Escritos {megas} MB")

    try:
        with db.pedidos.watch(resume_after=token) as cambios:
            cambios.try_next()
        print("Reanudado sin problema")
    except OperationFailure as error:
        print(error.details.get("codeName"), error.code)
