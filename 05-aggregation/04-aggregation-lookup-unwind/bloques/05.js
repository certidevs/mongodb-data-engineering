const cruce = [
  { $lookup: {
      from: "pedidos",
      localField: "_id",
      foreignField: "cliente._id",
      pipeline: [{ $match: { estado: "Entregado" } }],
      as: "pedidos"
  } },
  { $project: { _id: 0, nombre: 1, entregados: { $size: "$pedidos" } } },
  { $sort: { entregados: -1, nombre: 1 } },
  { $limit: 3 }
]
db.clientes.aggregate(cruce)
