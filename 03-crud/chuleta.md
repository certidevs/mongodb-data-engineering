# Chuleta: CRUD en `mongosh`

## Insertar

| Quieres | Escribe |
|---|---|
| Guardar un documento | `db.pedidos.insertOne({ ... })` |
| Guardar varios a la vez | `db.pedidos.insertMany([doc1, doc2])` |
| Parar en el primer error del lote | `insertMany(lote, { ordered: true })` |
| Seguir aunque un documento falle | `insertMany(lote, { ordered: false })` |

Con tu propio `_id`, repetir la inserción da `E11000 duplicate key error` y
no duplica: úsalo para reintentar sin miedo.

## Consultar

| Quieres | Escribe |
|---|---|
| Igual a | `{ campo: valor }` |
| Mayor que | `{ campo: { $gt: valor } }` |
| Menos o igual que | `{ campo: { $lte: valor } }` |
| Entre dos valores | `{ campo: { $gte: a, $lte: b } }` |
| Uno de varios | `{ campo: { $in: [a, b] } }` |
| Sin ese valor | `{ campo: { $ne: valor } }` |
| Varias condiciones a la vez | `{ $and: [cond1, cond2] }` |
| Alguna de varias | `{ $or: [cond1, cond2] }` |
| Dentro de un array | `{ "lineas.producto_id": 131 }` |
| Ordenar y limitar | `find(filtro).sort({ fecha: -1 }).limit(10)` |

## Actualizar y borrar

| Quieres | Escribe |
|---|---|
| Cambiar un campo | `db.pedidos.updateOne({ _id: 1 }, { $set: { estado: "Enviado" } })` |
| Cambiar todos los que cumplen | `db.pedidos.updateMany({ estado: "Pendiente" }, { $set: { ... } })` |
| Añadir un elemento a un array | `{ $push: { lineas: nuevaLinea } }` |
| Quitar un elemento de un array | `{ $pull: { lineas: { producto_id: 131 } } }` |
| Borrar el primero que cumple | `db.pedidos.deleteOne({ _id: 1 })` |
| Borrar todos los que cumplen | `db.pedidos.deleteMany({ estado: "Cancelado" })` |
