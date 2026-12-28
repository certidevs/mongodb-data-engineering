// Embedding vs referencing en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Las líneas, dentro del pedido ===

db.pedidos.countDocuments({ "lineas.6": { $exists: true } })
db.pedidos.updateOne(
  { _id: 50001 },
  { $set: { "lineas.0.unidades": 2 }, $inc: { total: Decimal128("46.50") } }
)
db.pedidos.findOne({ _id: 50001 }, { _id: 0, "lineas.unidades": 1, total: 1 })

// === 2. Las reseñas, fuera del producto ===

db.ficha.drop()
const producto = db.productos.findOne({ _id: 101 })
const plantilla = db.resenas.find({}, { _id: 0, producto_id: 0 }).toArray()
const resenas = Array.from({ length: 1000 }, (_, i) => plantilla[i % plantilla.length])
db.ficha.insertOne({ ...producto, resenas })
bsonsize(producto)
bsonsize(db.ficha.findOne())
bsonsize(db.ficha.findOne({}, { precio: 1 }))

// === 3. Lo que cuesta leer solo el precio ===

load("/datos/tiempos.js")

// === 4. El cliente, copiado a medias ===

const pedido = db.pedidos.findOne({ _id: 50001 })
pedido.cliente
db.clientes.findOne({ _id: pedido.cliente._id },
  { _id: 0, nombre: 1, email: 1, fecha_alta: 1 })

// === 5. El punto medio: las tres últimas dentro ===

const ultimas = db.resenas.find({ producto_id: 101 }, {
  _id: 0, producto_id: 0
}).sort({ fecha: -1 }).limit(3).toArray()
db.productos.updateOne({ _id: 101 }, { $set: { ultimas_resenas: ultimas } })
const lara = { autor: "Lara P.", fecha: ISODate("2025-12-18"), puntuacion: 5 }
const hugo = { autor: "Hugo T.", fecha: ISODate("2025-12-20"), puntuacion: 3 }
db.resenas.insertMany([{ producto_id: 101, ...lara }, { producto_id: 101, ...hugo }])
db.productos.updateOne({ _id: 101 }, {
  $push: { ultimas_resenas: { $each: [lara, hugo], $sort: { fecha: -1 }, $slice: 3 } }
})
db.productos.findOne({ _id: 101 }).ultimas_resenas.map((r) => r.autor)

// === 6. Tu turno ===

bsonsize(db.clientes.findOne({ _id: 141 }))
db.clientes.updateOne({ _id: 141 }, { $push: { direcciones: { $each: [
  { calle: "Gran Vía 12", ciudad: "Valencia" },
  { calle: "Mayor 3", ciudad: "Sevilla" }
] } } })
bsonsize(db.clientes.findOne({ _id: 141 }))
