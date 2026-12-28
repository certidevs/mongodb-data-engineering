// Desnormalización y validación de esquemas en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Una foto que no debe cambiar ===

db.productos.updateOne({ _id: 131 }, { $set: { precio: Decimal128("49.50") } })
db.productos.findOne({ _id: 131 }, { _id: 0, nombre: 1, precio: 1 })
db.pedidos.findOne({ _id: 50001 },
  { _id: 0, "lineas.nombre": 1, "lineas.precio": 1, total: 1 })

// === 2. Una copia que se queda vieja ===

db.clientes.updateOne({ _id: 141 }, { $set: { "direccion.ciudad": "Sevilla" } })
db.pedidos.countDocuments({ "cliente._id": 141, "cliente.ciudad": { $ne: "Sevilla" } })

db.pedidos.aggregate([
  { $lookup: {
    from: "clientes", localField: "cliente._id", foreignField: "_id", as: "original"
  } },
  { $match: { $expr: {
    $ne: ["$cliente.ciudad", { $first: "$original.direccion.ciudad" }]
  } } },
  { $count: "copias_viejas" }
])

// === 3. Ponerlas al día con updateMany ===

function cronometrar(accion) {
  const inicio = Date.now()
  const resultado = accion()
  print(Date.now() - inicio, "ms")
  return resultado
}
cronometrar(() => db.pedidos.updateMany(
  { "cliente._id": 141 }, { $set: { "cliente.ciudad": "Sevilla" } }
))

// === 4. Las dos escrituras a la vez ===

// Da error a propósito: se ha caído la conexión
const sesion = db.getMongo().startSession()
const tienda = sesion.getDatabase("brujula")
sesion.withTransaction(() => {
  tienda.clientes.updateOne({ _id: 141 }, { $set: { "direccion.ciudad": "Zaragoza" } })
  throw new Error("se ha caído la conexión")
})
db.clientes.findOne({ _id: 141 }, { _id: 0, "direccion.ciudad": 1 })

cronometrar(() => sesion.withTransaction(() => {
  tienda.clientes.updateOne({ _id: 141 }, { $set: { "direccion.ciudad": "Zaragoza" } })
  tienda.pedidos.updateMany({ "cliente._id": 141 },
    { $set: { "cliente.ciudad": "Zaragoza" } })
}))
sesion.endSession()

// === 5. Validar lo que se copia ===

// Da error a propósito: Document failed validation
db.runCommand({ collMod: "pedidos", validator: { $jsonSchema: {
  properties: {
    cliente: { required: ["_id", "nombre", "ciudad"] },
    total: { bsonType: "double" }
  }
} } }).ok
const pedido = {
  _id: 60000, cliente: { _id: 141, nombre: "Vera Castro", ciudad: "Zaragoza" }
}
db.pedidos.insertOne({ ...pedido, total: 199.00 })
db.runCommand({ collMod: "pedidos", validator: { $jsonSchema: {
  properties: {
    cliente: { required: ["_id", "nombre", "ciudad"] },
    total: { bsonType: ["int", "double", "decimal"] }
  }
} } }).ok
db.pedidos.insertOne({ ...pedido, total: 199.00 })
