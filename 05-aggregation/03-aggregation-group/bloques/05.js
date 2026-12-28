db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $sort: { fecha: 1 } },
  { $group: {
      _id: "$cliente._id",
      canales: { $push: "$canal" },
      canales_distintos: { $addToSet: "$canal" }
  } },
  { $match: { canales: { $size: 3 } } },
  { $sort: { _id: 1 } },
  { $limit: 2 }
])
