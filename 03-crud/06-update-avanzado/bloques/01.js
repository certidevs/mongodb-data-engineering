const leidoA = db.pedidos.findOne({ _id: 50001 }).total
const leidoB = db.pedidos.findOne({ _id: 50001 }).total
leidoA
db.pedidos.updateOne({ _id: 50001 }, { $set: { total: Decimal128("64.50") } })
db.pedidos.updateOne({ _id: 50001 }, { $set: { total: Decimal128("63.00") } })
db.pedidos.findOne({ _id: 50001 }, { total: 1 })
db.pedidos.updateOne(
  { _id: 50001, total: leidoB }, { $set: { total: Decimal128("63.00") } }
)
