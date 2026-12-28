function semanas(inicio) {
  return db.pedidos.aggregate([
    { $match: { estado: "Entregado",
        fecha: { $gte: ISODate("2024-01-01"), $lt: ISODate("2024-02-01") } } },
    { $group: {
        _id: { $dateTrunc: { date: "$fecha", unit: "week", startOfWeek: inicio } },
        pedidos: { $count: {} }
    } },
    { $sort: { _id: 1 } },
    { $project: {
        _id: 0,
        semana: { $dateToString: { date: "$_id", format: "%m-%d" } },
        pedidos: "$pedidos"
    } }
  ]).toArray()
}

semanas("sunday")

semanas("monday")
