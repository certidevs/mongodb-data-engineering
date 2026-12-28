db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: {
      _id: "$cliente._id",
      pedidos: { $count: {} },
      ticket_medio: { $avg: "$total" }
  } },
  { $match: { pedidos: { $gte: 3 } } },
  { $sort: { ticket_medio: -1, _id: 1 } },
  { $limit: 1 },
  { $set: { ticket_medio: { $round: ["$ticket_medio", 2] } } }
])
