db.productos.countDocuments({ precio: { $gt: 100 } })
const rango = { precio: { $gte: 50, $lte: 100 } }
db.productos.find(rango, { _id: 0, nombre: 1, precio: 1 })
