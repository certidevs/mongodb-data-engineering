# Chuleta: PyMongo, síncrono y asíncrono

## `MongoClient` (síncrono)

| Quieres | Escribe |
|---|---|
| Abrir el cliente | `with MongoClient(URI) as cliente: db = cliente.brujula` |
| Guardar | `db.pedidos.insert_one(pedido)` |
| Leer uno | `db.clientes.find_one({ "_id": 1 })` |
| Leer varios | `for doc in db.pedidos.find({ "canal": "Web" }): ...` |
| Actualizar | `db.pedidos.update_one({ "_id": 1 }, { "$set": { "estado": "Enviado" } })` |
| Actualizar y devolver el nuevo | `find_one_and_update(filtro, actualización, return_document=ReturnDocument.AFTER)` |
| Ver el plan | `db.pedidos.find(filtro).explain()` |
| Importe con precisión | `from bson.decimal128 import Decimal128; Decimal128("129.90")` |

## `AsyncMongoClient` (asíncrono)

| Quieres | Escribe |
|---|---|
| Abrir el cliente | `async with AsyncMongoClient(URI) as cliente: db = cliente.brujula` |
| Leer uno | `doc = await db.clientes.find_one({ "_id": 1 })` |
| Recorrer un cursor | `async for doc in db.pedidos.find(...): ...` (`find` va sin `await`) |
| Agregar | `cursor = await db.pedidos.aggregate([...])` (`aggregate` sí lo lleva) |
| Guardar | `await db.pedidos.insert_one(pedido)` |

Los dos clientes vienen en `pymongo`. `AsyncMongoClient` pertenece a un solo bucle de
eventos; si lo abres sin `async with`, ciérralo con `await cliente.close()`. Motor, la
biblioteca anterior, está retirada: los proyectos nuevos usan `AsyncMongoClient`.

La dirección sale de `MONGODB_URI`; si no está, usa
`mongodb://localhost:27017/?directConnection=true`.
