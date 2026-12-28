db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: { _id: "$cliente._id", gasto: { $sum: "$total" } } },
  { $group: {
      _id: null,
      clientes: { $count: {} },
      media_por_cliente: { $avg: "$gasto" },
      total: { $sum: "$gasto" }
  } },
  { $set: { media_por_cliente: { $round: ["$media_por_cliente", 2] } } }
])
