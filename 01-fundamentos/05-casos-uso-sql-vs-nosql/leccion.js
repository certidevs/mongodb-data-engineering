// Casos de uso de MongoDB frente a SQL
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. El catálogo, con una ficha distinta para cada producto ===

const fichas = db.productos.find().toArray()
const nombres = fichas.flatMap(
  p => Object.keys(p.caracteristicas)
)
new Set(nombres).size
const cuantas = fichas.map(
  p => Object.keys(p.caracteristicas).length
)
print([
  Math.min(...cuantas),
  Math.max(...cuantas)
])

// === 2. La contabilidad, con reglas entre registros ===

db.cobros.insertOne({
  pedido_id: 999999,
  importe: Decimal128("158.80")
})
db.pedidos.findOne({ _id: 999999 })

// === 3. Tu turno ===

new Set(db.resenas.find().toArray().flatMap(r => Object.keys(r))).size
