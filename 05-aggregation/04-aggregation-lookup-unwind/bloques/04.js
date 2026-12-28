db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: "$lineas" },
  { $limit: 1 },
  { $set: { "lineas.producto_id": -1 } },
  { $lookup: { from: "productos", localField: "lineas.producto_id",
      foreignField: "_id", as: "producto" } },
  { $unwind: "$producto" }
]).toArray()

db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: "$lineas" },
  { $limit: 1 },
  { $set: { "lineas.producto_id": -1 } },
  { $lookup: { from: "productos", localField: "lineas.producto_id",
      foreignField: "_id", as: "producto" } },
  { $unwind: { path: "$producto", preserveNullAndEmptyArrays: true } },
  { $project: { categoria: { $ifNull: ["$producto.categoria", "sin coincidencia"] } } }
])
