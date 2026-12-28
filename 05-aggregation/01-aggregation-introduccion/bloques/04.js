db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: { _id: "$canal", pedidos: { $sum: 1 }, importe: { $sum: "$total" } } },
  { $sort: { importe: -1 } }
])
