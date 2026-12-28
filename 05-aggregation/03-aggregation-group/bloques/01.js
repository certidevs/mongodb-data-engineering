db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: {
      _id: "$cliente._id",
      nombre: { $first: "$cliente.nombre" },
      pedidos: { $count: {} },
      gasto: { $sum: "$total" },
      pedido_menor: { $min: "$total" },
      pedido_mayor: { $max: "$total" }
  } },
  { $sort: { gasto: -1, _id: 1 } },
  { $limit: 2 }
])
