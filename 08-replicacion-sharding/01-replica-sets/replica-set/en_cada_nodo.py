import time

from pymongo import MongoClient

NODOS = ["mongo1", "mongo2", "mongo3"]


def contar(momento):
    cuentas = {}
    for nodo in NODOS:
        directo = MongoClient(nodo, directConnection=True)
        cuentas[nodo] = directo.brujula.resenas.count_documents({})
    print(momento, cuentas)


replica = MongoClient("mongodb://mongo1,mongo2,mongo3/?replicaSet=rs0")
contar("antes  ")
replica.brujula.resenas.delete_many({})
time.sleep(2)
contar("después")
