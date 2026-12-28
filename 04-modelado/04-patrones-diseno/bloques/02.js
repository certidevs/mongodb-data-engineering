db.resenas.aggregate([
  { $match: { producto_id: 101 } },
  { $group: { _id: "$producto_id", media: { $avg: "$puntuacion" }, total: { $sum: 1 } } }
])
db.resenas.find({
  producto_id: 101
}).explain("executionStats").executionStats.totalDocsExamined
