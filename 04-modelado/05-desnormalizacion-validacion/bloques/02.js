db.clientes.updateOne({ _id: 141 }, { $set: { "direccion.ciudad": "Sevilla" } })
db.pedidos.countDocuments({ "cliente._id": 141, "cliente.ciudad": { $ne: "Sevilla" } })
