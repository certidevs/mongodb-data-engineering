import sys
import time
from pathlib import Path

from bson import json_util
from pymongo import MongoClient

from conexion import URI

FICHERO = Path("token.json")
SOLO_ALTAS = [{"$match": {"operationType": "insert"}}]

token = None
if FICHERO.exists() and "--desde-ahora" not in sys.argv:
    token = json_util.loads(FICHERO.read_text(encoding="utf-8"))

with MongoClient(URI) as cliente:
    db = cliente.brujula
    with db.pedidos.watch(SOLO_ALTAS, resume_after=token) as cambios:
        print("Escuchando" + (" desde el último token" if token else " desde ahora"))
        limite = time.monotonic() + 8
        while time.monotonic() < limite:
            evento = cambios.try_next()
            if evento is None:
                continue
            pedido = evento["fullDocument"]
            resultado = db.avisos_almacen.update_one(
                {"_id": pedido["_id"]},
                {"$setOnInsert": {"estado": "pendiente"}},
                upsert=True,
            )
            nuevo = "nuevo" if resultado.upserted_id is not None else "ya lo tenía"
            print("Aviso:", pedido["_id"], "de", pedido["cliente"]["nombre"], "·", nuevo)
            if "--falla" in sys.argv:
                print("El programa se cae antes de guardar el token")
                sys.exit(1)
            FICHERO.write_text(json_util.dumps(evento["_id"]), encoding="utf-8")
            limite = time.monotonic() + 8
