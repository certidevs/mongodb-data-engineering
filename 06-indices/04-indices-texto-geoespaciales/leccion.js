// Índices de texto y geoespaciales en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Un índice de texto en español ===

db.productos.createIndex(
  { nombre: "text", descripcion: "text" },
  { default_language: "spanish" }
)

// === 2. Buscar y ordenar por relevancia ===

const buscar = (texto) => db.productos.find(
  { $text: { $search: texto } },
  { _id: 0, nombre: 1, puntos: { $meta: "textScore" } }
).sort({ puntos: { $meta: "textScore" } })
buscar("mochila").limit(5)

buscar("saco dormir")
buscar('"saco de dormir"')

db.productos.find(
  { $text: { $search: "mochila" }, precio: { $lt: Decimal128("60") } },
  { _id: 0, nombre: 1, precio: 1 }
)

// === 3. Que el nombre pese más ===

// Da error a propósito: An equivalent index already exists with a different name and options
db.productos.createIndex({ categoria: "text" })

db.productos.dropIndex("nombre_text_descripcion_text").ok
const opciones = { default_language: "spanish", weights: { nombre: 10 } }
db.productos.createIndex({ nombre: "text", descripcion: "text" }, opciones)
buscar("mochila").limit(5)

// === 4. La tilde cambia la raíz ===

db.productos.countDocuments({ $text: { $search: "batería" } })
db.productos.countDocuments({ $text: { $search: "bateria" } })
buscar("batería")
const raiz = (texto) => db.productos.find(
  { $text: { $search: texto } }
).explain().queryPlanner.winningPlan.parsedTextQuery.terms
raiz("batería")
raiz("bateria")

// === 5. Buscar por cercanía con 2dsphere ===

db.tiendas.drop()
db.tiendas.insertMany([
  { nombre: "Brújula Bilbao", punto: { type: "Point", coordinates: [-2.935, 43.263] } },
  { nombre: "Brújula Zaragoza", punto: { type: "Point", coordinates: [-0.877, 41.649] } },
  { nombre: "Brújula Madrid", punto: { type: "Point", coordinates: [-3.704, 40.417] } }
])
db.tiendas.createIndex({ punto: "2dsphere" })
const cliente = { type: "Point", coordinates: [-0.376, 39.47] }
db.tiendas.find({ punto: { $near: { $geometry: cliente } } }, { _id: 0, nombre: 1 })
