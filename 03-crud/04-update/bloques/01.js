db.productos.updateOne({ _id: 101 }, { $set: { precio: Decimal128("134.90") } })
db.productos.findOne({ _id: 101 }, { nombre: 1, precio: 1, stock: 1 })
