db.pedidos.aggregate([
  { $match: { _id: 54873 } },
  { $project: {
      _id: 0,
      importe: "$total",
      articulos: { $sum: "$lineas.unidades" },
      grande: { $gte: ["$total", 200] },
      dia: { $dayOfMonth: "$fecha" }
  } }
])
