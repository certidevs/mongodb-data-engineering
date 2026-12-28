db.pedidos.aggregate([
  { $lookup: {
    from: "clientes", localField: "cliente._id", foreignField: "_id", as: "original"
  } },
  { $match: { $expr: {
    $ne: ["$cliente.ciudad", { $first: "$original.direccion.ciudad" }]
  } } },
  { $count: "copias_viejas" }
])
