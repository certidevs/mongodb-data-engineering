from pymongo import MongoClient

from conexion import URI

with MongoClient(URI) as cliente:
    pedidos = cliente.brujula.pedidos
    with pedidos.watch(
        [{"$match": {"operationType": "update"}}],
        full_document_before_change="required",
        full_document="required",
    ) as cambios:
        pedidos.update_one({"_id": 50002}, {"$set": {"estado": "Devuelto"}})
        evento = cambios.next()
        print("Antes:  ", evento["fullDocumentBeforeChange"]["estado"])
        print("Después:", evento["fullDocument"]["estado"])
        print("Campos cambiados:", evento["updateDescription"]["updatedFields"])
