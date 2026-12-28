// Actualización de documentos con update
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Cambiar un campo con $set ===

db.productos.updateOne({ _id: 101 }, { $set: { precio: Decimal128("134.90") } })
db.productos.findOne({ _id: 101 }, { nombre: 1, precio: 1, stock: 1 })

// === 2. Cambiar un dato de un documento anidado ===

db.productos.updateOne({ _id: 101 }, { $set: { "caracteristicas.peso": "460 g" } })
db.productos.updateOne({ _id: 102 }, { $set: { caracteristicas: { peso: "650 g" } } })
db.productos.findOne({ _id: 101 }, { _id: 0, caracteristicas: 1 })
db.productos.findOne({ _id: 102 }, { _id: 0, caracteristicas: 1 })

// === 3. Sin operador no hay actualización ===

// Da error a propósito: Update document requires atomic operators
db.productos.updateOne({ _id: 101 }, { precio: Decimal128("134.90") })
db.productos.updateOne({ _id: 101 }, { $set: { precio: Decimal128("134.90") } })

// === 4. Sumar unidades y anotar la fecha ===

db.productos.updateOne(
  { _id: 101 }, { $inc: { stock: 10 }, $currentDate: { actualizado: true } }
)
db.productos.findOne({ _id: 101 }, { _id: 0, stock: 1, actualizado: 1 })
db.productos.updateMany({ categoria: "Calzado" }, { $set: { oferta: "enero" } })
db.productos.updateMany({ categoria: "Calzado" }, { $unset: { oferta: "" } })

// === 5. Descontar stock sin quedar en negativo ===

db.productos.updateOne({ _id: 136 }, { $inc: { stock: -2 } })
db.productos.findOne({ _id: 136 }, { _id: 0, nombre: 1, stock: 1 })

db.productos.updateOne({ _id: 136 }, { $set: { stock: 1 } })
const conStock = { _id: 136, stock: { $gte: 2 } }
db.productos.updateOne(conStock, { $inc: { stock: -2 } })
db.productos.findOne({ _id: 136 }, { _id: 0, nombre: 1, stock: 1 })

// === 6. upsert: crear si no existe ===

db.ajustes.updateOne(
  { _id: "envio" }, { $set: { gratisDesde: Decimal128("50") } }, { upsert: true }
)
db.productos.updateOne(
  { nombre: "Botas Anetto" }, { $set: { precio: Decimal128("139.90") } }, { upsert: true }
)
db.productos.findOne({ nombre: "Botas Anetto" })
