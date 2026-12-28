// Vistas y resultados guardados
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Una vista calcula al leer ===

// Da error a propósito: Namespace brujula.ventas_mensuales_vista is a view, not a collection
// Da error a propósito: Namespace brujula.ventas_mensuales_vista is a view, not a collection
const ventasPorMes = [
  { $match: { estado: "Entregado" } },
  { $group: {
      _id: { $dateTrunc: { date: "$fecha", unit: "month" } },
      pedidos: { $count: {} },
      ventas: { $sum: "$total" }
  } },
  { $sort: { _id: 1 } }
]

db.createView("ventas_mensuales_vista", "pedidos", ventasPorMes)

db.ventas_mensuales_vista.find({ _id: { $gte: ISODate("2025-10-01") } })

db.ventas_mensuales_vista.countDocuments()

db.ventas_mensuales_vista.insertOne({ _id: 1 })

db.ventas_mensuales_vista.createIndex({ ventas: 1 })

// === 2. Guardar el resultado con $merge ===

const guardar = { $merge: {
  into: "ventas_mensuales_guardadas",
  on: "_id",
  whenMatched: "replace",
  whenNotMatched: "insert"
} }

db.pedidos.aggregate([...ventasPorMes, guardar])

db.pedidos.aggregate([...ventasPorMes, guardar])

db.ventas_mensuales_guardadas.countDocuments()

function diciembre(coleccion) {
  return db[coleccion].findOne({ _id: ISODate("2025-12-01") }).ventas
}

db.pedidos.updateOne(
  { _id: 56270 }, { $set: { estado: "Devuelto" } })

diciembre("ventas_mensuales_vista")

diciembre("ventas_mensuales_guardadas")

db.pedidos.aggregate([
  { $match: { fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") } } },
  ...ventasPorMes,
  guardar
])

diciembre("ventas_mensuales_guardadas")

db.pedidos.updateOne(
  { _id: 56270 }, { $set: { estado: "Entregado" } })
db.pedidos.aggregate([...ventasPorMes, guardar])

// === 3. Reemplazar todo con $out ===

db.ventas_mensuales_reemplazadas.insertOne({ _id: "nota", texto: "esto desaparece" })

db.pedidos.aggregate([...ventasPorMes, { $out: "ventas_mensuales_reemplazadas" }])

db.ventas_mensuales_reemplazadas.countDocuments()

db.ventas_mensuales_reemplazadas.findOne({ _id: "nota" })

// === 4. Cuánto cuesta cada opción ===

function mediana(operacion) {
  const tiempos = []
  for (let i = 0; i < 5; i++) {
    const inicio = Date.now()
    operacion()
    tiempos.push(Date.now() - inicio)
  }
  return tiempos.sort((a, b) => a - b)[2]
}

console.table({
  "leer la vista": mediana(() => db.ventas_mensuales_vista.find().toArray()),
  "leer lo guardado": mediana(() => db.ventas_mensuales_guardadas.find().toArray()),
  "refrescar con $merge": mediana(() =>
    db.pedidos.aggregate([...ventasPorMes, guardar]).toArray()),
  "rehacer con $out": mediana(() => db.pedidos.aggregate(
    [...ventasPorMes, { $out: "ventas_mensuales_reemplazadas" }]).toArray())
})

// === 5. Una vista para ocultar campos ===

db.createView("clientes_publicos", "clientes", [
  { $project: { nombre: 1, direccion: 1 } }
])

db.clientes_publicos.findOne()
