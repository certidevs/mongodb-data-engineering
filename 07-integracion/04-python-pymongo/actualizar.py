from pymongo import MongoClient, ReturnDocument

from conexion import URI

with MongoClient(URI) as cliente:
    pedidos = cliente.brujula.pedidos
    anterior = pedidos.find_one_and_update(
        {"estado": "Pendiente"}, {"$set": {"estado": "Pagado"}})
    print("Sin opciones devuelve:", anterior and anterior["estado"])

    posterior = pedidos.find_one_and_update(
        {"estado": "Pagado"}, {"$set": {"estado": "Enviado"}},
        return_document=ReturnDocument.AFTER)
    print("Con ReturnDocument.AFTER:", posterior and posterior["estado"])
