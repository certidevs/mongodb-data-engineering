db.productos.find({ precio: { $lt: 50 } }, { _id: 0, nombre: 1, precio: 1 })
db.productos.countDocuments({ precio: { $lt: 50 } })
