from pymongo import MongoClient, ReadPreference

cliente = MongoClient("mongodb://mongo1,mongo2,mongo3/?replicaSet=rs0")
pedidos = cliente.brujula.pedidos

MODOS = ["PRIMARY", "PRIMARY_PREFERRED", "SECONDARY", "SECONDARY_PREFERRED", "NEAREST"]
for modo in MODOS:
    consulta = pedidos.with_options(read_preference=getattr(ReadPreference, modo))
    nodos = set()
    for _ in range(20):
        cursor = consulta.find().limit(1)
        next(cursor)
        nodos.add(cursor.address[0])
    print(f"{modo:20} {sorted(nodos)}")
