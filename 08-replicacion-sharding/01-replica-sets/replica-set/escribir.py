import time
from datetime import datetime, timezone

from bson.decimal128 import Decimal128
from pymongo import MongoClient
from pymongo.errors import PyMongoError

cliente = MongoClient("mongodb://mongo1,mongo2,mongo3/?replicaSet=rs0")
pedidos = cliente.brujula.pedidos
pedidos.delete_many({"_id": {"$gte": 60000}})

confirmados, anterior = [], None
for numero in range(60001, 60031):
    pedido = {"_id": numero, "fecha": datetime.now(timezone.utc),
              "canal": "Web", "total": Decimal128("49.90")}
    inicio = time.perf_counter()
    try:
        pedidos.insert_one(pedido)
    except PyMongoError as error:
        print(f"pedido {numero}  ERROR  {type(error).__name__}")
    else:
        tardo = time.perf_counter() - inicio
        nodo = cliente.primary[0]
        aviso = "(nuevo primario)" if anterior not in (None, nodo) else ""
        anterior = nodo
        confirmados.append(numero)
        print(f"pedido {numero}  {tardo:5.2f} s  en {nodo}  {aviso}")
    time.sleep(0.5)

guardados = pedidos.count_documents({"_id": {"$in": confirmados}})
print(f"confirmados: {len(confirmados)}, en la base: {guardados}")
