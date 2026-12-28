show dbs
show collections
db.pedidos.countDocuments()
db.productos.findOne({}, { nombre: 1, precio: 1, stock: 1 })
