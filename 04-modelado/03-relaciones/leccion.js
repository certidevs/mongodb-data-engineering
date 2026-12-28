// Relaciones one-to-one, one-to-many y many-to-many en documentos
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Antes de empezar ===

db.rutas.insertMany([
  { _id: "moncayo", nombre: "Cima del Moncayo", productos: [101, 112, 131] },
  { _id: "penalara", nombre: "Laguna de Peñalara", productos: [104, 119] },
  { _id: "aneto", nombre: "Aneto por el glaciar", productos: [102, 117, 130, 131] }
])

// === 2. Referencias en un lado ===

const ruta = db.rutas.findOne({ _id: "moncayo" })
db.productos.find({ _id: { $in: ruta.productos } }, { _id: 0, nombre: 1 })
db.rutas.find({ productos: 131 }, { _id: 0, nombre: 1 })

// === 3. Referencias en los dos lados ===

db.rutas.find().forEach((r) => db.productos.updateMany(
  { _id: { $in: r.productos } }, { $addToSet: { rutas: r._id } }
))
db.productos.findOne({ _id: 131 }, { _id: 0, nombre: 1, rutas: 1 })
db.productos.find({ rutas: "aneto" }, { _id: 0, nombre: 1 })

// === 4. Una colección cuando la relación tiene datos ===

db.recomendaciones.insertMany([
  { ruta_id: "aneto", producto_id: 102, motivo: "Admiten crampones", imprescindible: true },
  { ruta_id: "aneto", producto_id: 130, motivo: "Hay nieve arriba", imprescindible: true },
  { ruta_id: "aneto", producto_id: 131, motivo: "Alivian las rodillas",
    imprescindible: false },
  { ruta_id: "moncayo", producto_id: 131, motivo: "Bajada con piedra",
    imprescindible: false }
])
db.recomendaciones.find({ ruta_id: "aneto", imprescindible: true },
  { _id: 0, producto_id: 1, motivo: 1 })
db.recomendaciones.find({ producto_id: 131 }, { _id: 0, ruta_id: 1, motivo: 1 })

// === 5. Referencias que se quedan sueltas ===

db.rutas.deleteOne({ _id: "aneto" })
const vivas = db.rutas.distinct("_id")
db.productos.find({ rutas: { $elemMatch: { $nin: vivas } } },
  { _id: 0, nombre: 1, rutas: 1 })
db.recomendaciones.find({ ruta_id: { $nin: vivas } },
  { _id: 0, ruta_id: 1, producto_id: 1 })

db.productos.updateMany({}, { $pull: { rutas: "aneto" } })
db.recomendaciones.deleteMany({ ruta_id: "aneto" })

// === 6. Tu turno ===

db.rutas.insertOne({
  _id: "pedriza", nombre: "Circuito de la Pedriza", productos: [104, 119, 136]
})
