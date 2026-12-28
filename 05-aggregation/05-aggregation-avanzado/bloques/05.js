db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: "$lineas" },
  { $replaceRoot: { newRoot: "$lineas" } }
])
