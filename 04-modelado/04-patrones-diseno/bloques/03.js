db.resenas.aggregate([
  { $group: { _id: "$producto_id", suma: { $sum: "$puntuacion" }, total: { $sum: 1 } } }
]).forEach((r) => db.productos.updateOne(
  { _id: r._id },
  { $set: { valoracion: { suma: r.suma, total: r.total, media: r.suma / r.total } } }
))
db.productos.findOne({ _id: 101 }, { _id: 0, nombre: 1, valoracion: 1 })
db.productos.find({ _id: 101 }).explain("executionStats").executionStats.totalDocsExamined
