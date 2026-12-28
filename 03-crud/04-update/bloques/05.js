db.productos.updateOne({ _id: 136 }, { $inc: { stock: -2 } })
db.productos.findOne({ _id: 136 }, { _id: 0, nombre: 1, stock: 1 })
