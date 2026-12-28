// Eliminación de documentos con delete
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Contar antes de borrar ===

const cancelados = { estado: "Cancelado", fecha: { $lt: ISODate("2025-01-01") } }
db.pedidos.countDocuments(cancelados)
db.pedidos.find(cancelados, { fecha: 1, estado: 1 }).limit(2)
db.pedidos.deleteMany(cancelados)
db.pedidos.countDocuments(cancelados)
db.pedidos.countDocuments()

// === 2. Borrar un solo documento ===

db.resenas.findOne({ _id: 7 }, { autor: 1, puntuacion: 1 })
db.resenas.deleteOne({ _id: 7 })
db.resenas.deleteOne({ _id: 7 })

// === 3. El filtro vacío lo borra todo ===

const copia = db.pruebas.insertMany(db.resenas.find().toArray())
db.pruebas.createIndex({ puntuacion: 1 })
db.pruebas.deleteMany({})
db.pruebas.getIndexes()
db.pruebas.drop()
db.getCollectionNames()

// === 4. Marcar en lugar de borrar ===

db.productos.updateOne({ _id: 135 }, { $currentDate: { borrado: true } })
db.productos.countDocuments()
db.productos.countDocuments({ borrado: null })
db.productos.find({ nombre: /^M/ }, { _id: 0, nombre: 1 })
db.productos.find({ nombre: /^M/, borrado: null }, { _id: 0, nombre: 1 })

// === 5. Borrar un cliente deja sus pedidos ===

db.clientes.deleteOne({ _id: 24 })
db.pedidos.countDocuments({ "cliente._id": 24 })
db.pedidos.findOne({ "cliente._id": 24 }, { _id: 0, cliente: 1 })
db.pedidos.updateMany(
  { "cliente._id": 24 },
  { $set: { "cliente.nombre": "Cliente borrado" }, $unset: { "cliente.ciudad": "" } }
)
db.pedidos.findOne({ "cliente._id": 24 }, { _id: 0, cliente: 1 })

// === 6. Borrar y quedarte con lo borrado ===

// Da error a propósito: Cannot read properties of null (reading 'tipo')
db.cola.insertOne({ _id: 1, tipo: "enviar factura", estado: "pendiente" })
const sacar = () => db.cola.findOneAndDelete({ estado: "pendiente" })
sacar().tipo
sacar().tipo
const tarea = sacar()
tarea ? tarea.tipo : "No quedan tareas"
