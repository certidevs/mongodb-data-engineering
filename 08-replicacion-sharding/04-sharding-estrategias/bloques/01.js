db.pedidos.createIndex({ fecha: 1 })
db.pedidos.createIndex({ "cliente._id": 1 })
db.pedidos.createIndex({ estado: 1 })
