db.pedidos.createIndex({ "cliente._id": 1 }, { name: "por_cliente" })
db.pedidos.dropIndex("_id_")
