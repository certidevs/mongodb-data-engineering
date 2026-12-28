db.pedidos.insertOne(pedido)
db.pedidos.countDocuments({ estado: "Pendiente" })
