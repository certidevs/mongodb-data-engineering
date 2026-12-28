db.pedidos.aggregate([
  { $match: { estado: "Entregado", canal: "Web" } },
  { $sort: { total: -1, _id: 1 } },
  { $skip: 3 },
  { $limit: 3 },
  { $project: { total: 1, articulos: { $sum: "$lineas.unidades" } } }
])
