// Proyecciones, cursores y control de resultados
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Elegir qué campos salen ===

// Da error a propósito: Cannot do exclusion on field stock in inclusion projection
const calzado = { categoria: "Calzado" }
db.productos.find(calzado, { nombre: 1, precio: 1, _id: 0 }).limit(3)
db.productos.find(calzado, { nombre: 1, stock: 0 })

// === 2. Ordenar y quedarte con los primeros ===

db.productos.find({}, { _id: 0, nombre: 1, precio: 1 }).sort({ precio: -1 }).limit(3)

// === 3. Ordenar ciudades con tildes ===

db.recogidas.insertMany([
  { _id: 1, ciudad: "Zaragoza" }, { _id: 2, ciudad: "Ávila" },
  { _id: 3, ciudad: "Barcelona" }, { _id: 4, ciudad: "Bilbao" }
])
db.recogidas.find().sort({ ciudad: 1 })
db.recogidas.find().sort({ ciudad: 1 }).collation({ locale: "es" })

db.recogidas.findOne({ ciudad: "avila" })
db.recogidas.find({ ciudad: "avila" }).collation({ locale: "es", strength: 1 })

// === 4. Paginar con skip, y por qué hace falta desempatar ===

db.productos.find({}, { nombre: 1, categoria: 1 }).sort({ categoria: 1 }).limit(5)
db.productos.find({}, { nombre: 1, categoria: 1 }).sort({ categoria: 1 }).skip(5).limit(5)

// === 5. La última página: skip contra marcador ===

const conSkip = db.pedidos.find().sort({ _id: 1 }).skip(6260).limit(20)
conSkip.explain("executionStats").executionStats.totalKeysExamined
const tras = { _id: { $gt: 56260 } }
const conMarcador = db.pedidos.find(tras).sort({ _id: 1 }).limit(20)
conMarcador.explain("executionStats").executionStats.totalKeysExamined
