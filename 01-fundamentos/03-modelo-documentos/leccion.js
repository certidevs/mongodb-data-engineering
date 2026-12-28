// Modelo de documentos, BSON y colecciones
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Cada valor tiene un tipo ===

db.productos.findOne(
  { _id: 104 },
  { _id: 0, nombre: { $type: "$nombre" }, precio: { $type: "$precio" },
    stock: { $type: "$stock" }, tallas: { $type: "$tallas" },
    caracteristicas: { $type: "$caracteristicas" } }
)
db.pedidos.findOne(
  { _id: 56128 },
  { _id: 0, fecha: { $type: "$fecha" }, total: { $type: "$total" },
    cliente: { $type: "$cliente" }, lineas: { $type: "$lineas" } }
)

// === 2. Un número escrito en mongosh ===

db.pruebas.insertOne({ _id: 1, a: 199.00, b: 199.50, c: Decimal128("199.00") })
db.pruebas.findOne(
  { _id: 1 },
  { _id: 0, a: { $type: "$a" }, b: { $type: "$b" }, c: { $type: "$c" } }
)

// === 3. Por qué el dinero va en Decimal128 ===

// Da error a propósito: Decimal128 must take a Buffer or string
0.1 + 0.2
db.pruebas.insertOne({
  _id: 2,
  d: [0.1, 0.2],
  m: [Decimal128("0.1"), Decimal128("0.2")]
})
db.pruebas.findOne(
  { _id: 2 },
  { _id: 0, conDouble: { $sum: "$d" }, conDecimal: { $sum: "$m" } }
)
Decimal128(19.99)
Decimal128("19.99")

// === 4. El _id ===

// Da error a propósito: The '_id' value cannot be of type array
// Da error a propósito: E11000 duplicate key error collection: brujula.productos index: _id_ dup key: { _id: 104 }
const r = db.pruebas.insertOne({ nota: "sin _id" })
r.insertedId
r.insertedId.getTimestamp()
db.pruebas.insertOne({ _id: [1, 2] })
db.productos.insertOne({ _id: 104 })

// === 5. Al pasar a JSON se pierden los tipos ===

const pedido = db.pedidos.findOne({ _id: 56128 }, { fecha: 1, total: 1 })
JSON.stringify(pedido)
db.copia.insertOne(JSON.parse(JSON.stringify(pedido)))
db.copia.findOne({}, { _id: 0, fecha: { $type: "$fecha" }, total: { $type: "$total" } })
EJSON.stringify(pedido)

// === 6. Los límites ===

// Da error a propósito: object to insert too large. size in bytes: 16777250, max size: 16777216
db.pruebas.insertOne({ texto: "x".repeat(16 * 1024 * 1024) })

// === 7. Tu turno ===

db.pruebas.insertOne({ _id: 3, p: 24.00, q: 24.50 })
db.pruebas.findOne({ _id: 3 }, { _id: 0, p: { $type: "$p" }, q: { $type: "$q" } })
