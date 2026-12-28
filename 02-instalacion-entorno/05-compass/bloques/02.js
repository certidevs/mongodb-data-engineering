[
  { $match: { estado: "Entregado" } },
  { $group: { _id: "$cliente.ciudad", ventas: { $sum: "$total" } } },
  { $sort: { ventas: -1 } },
  { $limit: 5 }
]
