db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2025-01-01"), $lt: ISODate("2026-01-01") }
  } },
  { $group: {
      _id: { canal: "$canal", mes: { $dateTrunc: { date: "$fecha", unit: "month" } } },
      ventas: { $sum: "$total" }
  } },
  { $setWindowFields: {
      partitionBy: "$_id.canal",
      sortBy: { "_id.mes": 1 },
      output: {
        acumulado: { $sum: "$ventas", window: { documents: ["unbounded", "current"] } },
        media_3_meses: { $avg: "$ventas", window: { documents: [-2, 0] } },
        mes_anterior: { $shift: { output: "$ventas", by: -1 } }
      }
  } },
  { $match: { "_id.canal": "Web", "_id.mes": { $gte: ISODate("2025-10-01") } } },
  { $sort: { "_id.mes": 1 } },
  { $project: {
      _id: 0,
      mes: { $dateToString: { date: "$_id.mes", format: "%Y-%m" } },
      ventas: "$ventas",
      acumulado: "$acumulado",
      media_3_meses: { $round: ["$media_3_meses", 2] },
      diferencia: { $subtract: ["$ventas", "$mes_anterior"] }
  } }
])
