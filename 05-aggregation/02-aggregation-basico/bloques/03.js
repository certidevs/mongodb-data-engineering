db.pedidos.aggregate([
  { $match: { _id: 54873 } },
  { $project: { _id: 0, canal: 1 } },
  { $set: { doble: { $multiply: ["$total", 2] }, grande: { $gte: ["$total", 200] } } }
])
