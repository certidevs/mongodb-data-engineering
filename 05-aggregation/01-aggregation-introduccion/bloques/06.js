db.pedidos.aggregate([
  { $group: { _id: "$canal", importe: { $sum: "$total" } } },
  { $sort: { importe: -1 } }
])

db.pedidos.aggregate([
  { $group: { _id: "$estado", pedidos: { $sum: 1 }, importe: { $sum: "$total" } } },
  { $sort: { importe: -1 } }
])
