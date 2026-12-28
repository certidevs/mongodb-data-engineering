db.productos.updateOne({ _id: 101 }, { precio: Decimal128("134.90") })
db.productos.updateOne({ _id: 101 }, { $set: { precio: Decimal128("134.90") } })
