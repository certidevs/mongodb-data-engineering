const ventas105 = [
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2024-01-01"), $lt: ISODate("2024-07-01") }
  } },
  { $unwind: "$lineas" },
  { $match: { "lineas.producto_id": 105 } },
  { $group: {
      _id: { $dateTrunc: { date: "$fecha", unit: "month" } },
      unidades: { $sum: "$lineas.unidades" }
  } },
  { $project: { _id: 0, mes: "$_id", unidades: "$unidades" } },
  { $sort: { mes: 1 } }
]

db.pedidos.aggregate(ventas105)
