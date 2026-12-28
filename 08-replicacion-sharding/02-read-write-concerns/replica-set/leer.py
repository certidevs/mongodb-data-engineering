from pymongo import MongoClient, ReadPreference
from pymongo.read_concern import ReadConcern
from pymongo.write_concern import WriteConcern

cliente = MongoClient("mongodb://mongo1,mongo2,mongo3/?replicaSet=rs0")
pedidos = cliente.brujula.pedidos
escribir = pedidos.with_options(write_concern=WriteConcern("majority"))
leer = pedidos.with_options(read_preference=ReadPreference.SECONDARY,
                            read_concern=ReadConcern("majority"))
pedidos.delete_many({"_id": {"$gte": 80000}})


def sin_verlo(primero, sesion=None):
    fallos = 0
    for numero in range(primero, primero + 500):
        escribir.insert_one({"_id": numero, "canal": "Web"}, session=sesion)
        if leer.find_one({"_id": numero}, session=sesion) is None:
            fallos += 1
    return f"{fallos} de 500 lecturas no ven el pedido"


print("sin sesión causal:", sin_verlo(80000))
with cliente.start_session(causal_consistency=True) as sesion:
    print("con sesión causal:", sin_verlo(81000, sesion))
