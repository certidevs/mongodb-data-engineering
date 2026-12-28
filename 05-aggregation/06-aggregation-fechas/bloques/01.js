db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: {
      _id: { $dateTrunc: { date: "$fecha", unit: "month" } },
      pedidos: { $count: {} },
      ventas: { $sum: "$total" }
  } },
  { $sort: { _id: 1 } },
  { $project: {
      _id: 0,
      mes: { $dateToString: { date: "$_id", format: "%Y-%m" } },
      pedidos: "$pedidos",
      ventas: "$ventas"
  } }
]).toArray()
