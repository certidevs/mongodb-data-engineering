// Patrones de diseño en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Antes de empezar ===

const base = db.resenas.find({}, { _id: 0 }).toArray()
for (let i = 0; i < 500; i++) db.resenas.insertMany(base.map((r) => ({ ...r })))
db.resenas.createIndex({ producto_id: 1, fecha: -1 })

const catalogo = db.productos.find({}, { _id: 0 }).toArray()
for (let i = 0; i < 1000; i++) db.catalogo.insertMany(catalogo.map((p) => ({ ...p })))

print("reseñas:", db.resenas.countDocuments(), "catálogo:", db.catalogo.countDocuments())

// === 2. Calculado: la nota media, ya hecha ===

db.resenas.aggregate([
  { $match: { producto_id: 101 } },
  { $group: { _id: "$producto_id", media: { $avg: "$puntuacion" }, total: { $sum: 1 } } }
])
db.resenas.find({
  producto_id: 101
}).explain("executionStats").executionStats.totalDocsExamined

db.resenas.aggregate([
  { $group: { _id: "$producto_id", suma: { $sum: "$puntuacion" }, total: { $sum: 1 } } }
]).forEach((r) => db.productos.updateOne(
  { _id: r._id },
  { $set: { valoracion: { suma: r.suma, total: r.total, media: r.suma / r.total } } }
))
db.productos.findOne({ _id: 101 }, { _id: 0, nombre: 1, valoracion: 1 })
db.productos.find({ _id: 101 }).explain("executionStats").executionStats.totalDocsExamined

db.productos.updateOne({ _id: 101 }, [
  { $set: {
    "valoracion.suma": { $add: ["$valoracion.suma", 5] },
    "valoracion.total": { $add: ["$valoracion.total", 1] }
  } },
  { $set: { "valoracion.media": { $divide: ["$valoracion.suma", "$valoracion.total"] } } }
])

// === 3. Subconjunto: solo las últimas dentro ===

const todas = db.resenas.find({ producto_id: 101 }, { _id: 0, producto_id: 0 }).toArray()
db.productos.updateOne({ _id: 101 }, { $set: { resenas: todas } })
print(bsonsize(db.productos.findOne({ _id: 101 })), "bytes con todas las reseñas")
const ultimas = db.resenas.find({ producto_id: 101 }, {
  _id: 0, producto_id: 0
}).sort({ fecha: -1 }).limit(3).toArray()
db.productos.updateOne({ _id: 101 },
  { $set: { ultimas_resenas: ultimas }, $unset: { resenas: "" } })
print(bsonsize(db.productos.findOne({ _id: 101 })), "bytes con las tres últimas")

// === 4. Atributos: buscar por cualquier característica ===

const claves = new Set()
db.productos.find().forEach((p) =>
  Object.keys(p.caracteristicas).forEach((k) => claves.add(k)))
claves.size
db.catalogo.find({
  "caracteristicas.capacidad": "1 litro"
}).explain("executionStats").executionStats.totalDocsExamined

db.catalogo.updateMany({ caracteristicas: { $exists: true } }, [
  { $set: { atributos: { $objectToArray: "$caracteristicas" } } },
  { $unset: "caracteristicas" }
])
db.catalogo.createIndex({ "atributos.k": 1, "atributos.v": 1 })
db.catalogo.find({
  atributos: { $elemMatch: { k: "capacidad", v: "1 litro" } }
}).explain("executionStats").executionStats.totalDocsExamined

// === 5. Versionado: convivir con dos formas ===

const migrar = [
  { $set: { atributos: { $objectToArray: "$caracteristicas" }, version_esquema: 2 } },
  { $unset: "caracteristicas" }
]
db.productos.updateMany({ categoria: "Acampada", version_esquema: { $ne: 2 } }, migrar)
const nuevo = { "atributos.k": "peso" }
const antiguo = { "caracteristicas.peso": { $exists: true } }
print(db.productos.countDocuments(nuevo), "con el formato nuevo")
print(db.productos.countDocuments(antiguo), "con el antiguo")
print(db.productos.countDocuments({ $or: [nuevo, antiguo] }), "con cualquiera de los dos")
db.productos.updateMany({ version_esquema: { $ne: 2 } }, migrar)
print(db.productos.countDocuments(nuevo), "al terminar")
