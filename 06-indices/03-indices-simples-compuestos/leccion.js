// Índices simples, compuestos y multikey en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Un índice sobre un solo campo ===

const entregados = (minimo) => db.pedidos.find(
  { estado: "Entregado", total: { $gte: Decimal128(minimo) } }
).sort({ fecha: -1 }).limit(20)

const coste = (consulta) => {
  const informe = consulta.explain("executionStats")
  const plan = JSON.stringify(informe.queryPlanner.winningPlan)
  const cifras = informe.executionStats
  return { devueltos: cifras.nReturned, claves: cifras.totalKeysExamined,
    documentos: cifras.totalDocsExamined, sort: plan.includes('"SORT"') }
}

db.pedidos.createIndex({ estado: 1 })
coste(entregados("200"))

// === 2. El índice compuesto ordena por varios campos ===

db.pedidos.dropIndex("estado_1")
const esr = { estado: 1, fecha: -1, total: 1 }
db.pedidos.createIndex(esr)
db.pedidos.find({ estado: "Entregado" }).hint(esr).returnKey(true).limit(5)

// === 3. Tres órdenes para la misma consulta ===

const ers = { estado: 1, total: 1, fecha: -1 }
const res = { total: 1, estado: 1, fecha: -1 }
db.pedidos.createIndex(ers)
db.pedidos.createIndex(res)
coste(entregados("200").hint(esr))
coste(entregados("200").hint(ers))
coste(entregados("200").hint(res))

// === 4. Cuándo gana otro orden ===

coste(entregados("700").hint(esr))
coste(entregados("700").hint(ers))
coste(entregados("700"))

// === 5. Los primeros campos deciden qué consultas sirven ===

db.pedidos.dropIndex(ers)
db.pedidos.dropIndex(res)

// === 6. Índices multikey ===

db.productos.createIndex({ tallas: 1 })
db.pedidos.createIndex({ "lineas.producto_id": 1 })
db.productos.validate().keysPerIndex
db.pedidos.validate().keysPerIndex
coste(db.pedidos.find({ "lineas.producto_id": 101 }))

// === 7. Solo un array por índice ===

// Da error a propósito: cannot index parallel arrays [colores] [tallas]
db.productos.createIndex({ tallas: 1, colores: 1 })
db.productos.updateOne({ _id: 101 }, { $set: { colores: ["verde", "marrón"] } })
