const guardar = { $merge: {
  into: "ventas_mensuales_guardadas",
  on: "_id",
  whenMatched: "replace",
  whenNotMatched: "insert"
} }

db.pedidos.aggregate([...ventasPorMes, guardar])

db.pedidos.aggregate([...ventasPorMes, guardar])

db.ventas_mensuales_guardadas.countDocuments()
