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
