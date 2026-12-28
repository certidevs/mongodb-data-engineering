db.productos.updateOne({ _id: 136 }, { $set: { stock: 1 } })
const conStock = { _id: 136, stock: { $gte: 2 } }
db.productos.updateOne(conStock, { $inc: { stock: -2 } })
db.productos.findOne({ _id: 136 }, { _id: 0, nombre: 1, stock: 1 })
