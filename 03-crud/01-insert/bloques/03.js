db.pedidos.deleteMany({ estado: "Pendiente" })
db.pedidos.insertOne({ ...pedido, _id: 56274 })
db.pedidos.insertOne({ ...pedido, _id: 56274 })
db.pedidos.countDocuments({ estado: "Pendiente" })
