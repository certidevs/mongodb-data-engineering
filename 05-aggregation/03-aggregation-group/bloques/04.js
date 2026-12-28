db.pedidos.aggregate([
  { $group: {
      _id: { canal: "$canal", estado: "$estado" },
      pedidos: { $sum: 1 },
      importe: { $sum: "$total" }
  } },
  { $sort: { importe: -1 } },
  { $limit: 4 }
])
