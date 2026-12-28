db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2025-01-01"), $lt: ISODate("2026-01-01") }
  } },
  { $group: {
      _id: null,
      pedidos: { $count: {} },
      media: { $avg: "$total" },
      mediana: { $median: { input: "$total", method: "approximate" } },
      p90: { $percentile: { input: "$total", p: [0.9], method: "approximate" } }
  } },
  { $set: { media: { $round: ["$media", 2] }, mediana: { $round: ["$mediana", 2] } } }
])
