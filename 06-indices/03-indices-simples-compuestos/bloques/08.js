db.productos.createIndex({ tallas: 1 })
db.pedidos.createIndex({ "lineas.producto_id": 1 })
db.productos.validate().keysPerIndex
db.pedidos.validate().keysPerIndex
coste(db.pedidos.find({ "lineas.producto_id": 101 }))
