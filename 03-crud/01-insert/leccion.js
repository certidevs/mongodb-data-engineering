// Inserción de documentos con insertOne e insertMany
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Guardar un pedido con insertOne ===

const pedido = {
  fecha: new Date(), canal: "Web", estado: "Pendiente",
  cliente: { _id: 24, nombre: "Martín Marín", ciudad: "Barcelona" },
  lineas: [
    { producto_id: 131, nombre: "Bastones Veleta", unidades: 2,
      precio: Decimal128("46.50"), descuento: 0 },
    { producto_id: 133, nombre: "Cantimplora térmica Ésera", unidades: 1,
      precio: Decimal128("29.90"), descuento: 0 }
  ],
  total: Decimal128("122.90")
}
const respuesta = db.pedidos.insertOne(pedido)
respuesta
db.pedidos.findOne({ _id: respuesta.insertedId })

// === 2. Repetir la inserción duplica el pedido ===

db.pedidos.insertOne(pedido)
db.pedidos.countDocuments({ estado: "Pendiente" })

// === 3. Poner tu propio número de pedido ===

// Da error a propósito: E11000 duplicate key error collection: brujula.pedidos index: _id_ dup key: { _id: 56274 }
db.pedidos.deleteMany({ estado: "Pendiente" })
db.pedidos.insertOne({ ...pedido, _id: 56274 })
db.pedidos.insertOne({ ...pedido, _id: 56274 })
db.pedidos.countDocuments({ estado: "Pendiente" })

// === 4. Varios pedidos de una vez con insertMany ===

// Da error a propósito: E11000 duplicate key error collection: brujula.pedidos index: _id_ dup key: { _id: 56274 }
const lote = [
  { _id: 56275, canal: "Tienda", total: Decimal128("29.90") },
  { _id: 56274, canal: "Web", total: Decimal128("122.90") },
  { _id: 56276, canal: "Tienda", total: Decimal128("13.50") }
]
db.pedidos.insertMany(lote)
db.pedidos.countDocuments({ _id: { $gt: 56274 } })

// === 5. Seguir aunque uno falle ===

// Da error a propósito: E11000 duplicate key error collection: brujula.pedidos index: _id_ dup key: { _id: 56274 }
const otro = [
  { _id: 56277, canal: "Tienda", total: Decimal128("15.90") },
  { _id: 56274, canal: "Web", total: Decimal128("122.90") },
  { _id: 56278, canal: "Tienda", total: Decimal128("42.90") }
]
db.pedidos.insertMany(otro, { ordered: false })
db.pedidos.countDocuments({ _id: { $gt: 56276 } })
