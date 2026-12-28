db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: { _id: null, pedidos: { $sum: 1 }, importe: { $sum: "$total" } } }
])
