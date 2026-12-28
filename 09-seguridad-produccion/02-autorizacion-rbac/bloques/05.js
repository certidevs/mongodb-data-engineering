db.ventas.aggregate([
  { $match: { estado: { $ne: "Cancelado" } } },
  { $group: { _id: "$canal", pedidos: { $sum: 1 }, total: { $sum: "$total" } } },
  { $sort: { total: -1 } }
])
db.clientes.findOne()
