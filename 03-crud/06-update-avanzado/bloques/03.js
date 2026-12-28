db.pedidos.findOne({ _id: 50291 }, { total: 1 })
db.pedidos.updateMany({}, [{ $set: { total } }])
db.pedidos.findOne({ _id: 50291 }, { total: 1 })
const millonesima = Decimal128("0.000001")
const comercial = { $round: [{ $add: [suma, millonesima] }, 2] }
db.pedidos.updateMany({}, [{ $set: { total: comercial } }])
db.pedidos.updateMany({}, [{ $set: { total: comercial } }])
