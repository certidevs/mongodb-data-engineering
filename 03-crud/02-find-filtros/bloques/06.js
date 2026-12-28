db.productos.countDocuments({ precio: { $gt: "100" } })
db.pedidos.findOne({ _id: "56001" })
db.pedidos.findOne({ _id: 56001 }, { canal: 1 })
