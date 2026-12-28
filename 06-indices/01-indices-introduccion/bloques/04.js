db.pedidos.createIndex({ "cliente._id": 1 })
trabajo(db.pedidos.find({ "cliente._id": 23 }))
