// Principios de schema design en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. La carga de trabajo, primero ===

db.pedidos.countDocuments()
db.pedidos.countDocuments({
  fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") }
})
db.resenas.countDocuments()

// === 2. De las consultas salen las colecciones ===

db.pedidos.findOne({ _id: 50001 })

// === 3. Dos diseños para la ficha de producto ===

const producto = db.productos.findOne({ _id: 101 })
const resenas = db.resenas.find({ producto_id: 101 }).toArray()
db.ficha.insertOne({ ...producto, resenas })
print("A:", bsonsize(producto), "bytes y", resenas.length, "reseñas aparte")
print("B:", bsonsize(db.ficha.findOne()), "bytes en un documento")

// === 4. Patrones e índices ===

const leidos = (c) => c.explain("executionStats").executionStats.totalDocsExamined
print(leidos(db.resenas.find({ producto_id: 101 })),
  leidos(db.productos.find({ categoria: "Calzado" })))
db.resenas.createIndex({ producto_id: 1 })
db.productos.createIndex({ categoria: 1 })
print(leidos(db.resenas.find({ producto_id: 101 })),
  leidos(db.productos.find({ categoria: "Calzado" })))
