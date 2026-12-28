db.pedidos.countDocuments({ "lineas.6": { $exists: true } })
db.pedidos.updateOne(
  { _id: 50001 },
  { $set: { "lineas.0.unidades": 2 }, $inc: { total: Decimal128("46.50") } }
)
db.pedidos.findOne({ _id: 50001 }, { _id: 0, "lineas.unidades": 1, total: 1 })
