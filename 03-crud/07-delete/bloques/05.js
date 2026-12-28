db.clientes.deleteOne({ _id: 24 })
db.pedidos.countDocuments({ "cliente._id": 24 })
db.pedidos.findOne({ "cliente._id": 24 }, { _id: 0, cliente: 1 })
db.pedidos.updateMany(
  { "cliente._id": 24 },
  { $set: { "cliente.nombre": "Cliente borrado" }, $unset: { "cliente.ciudad": "" } }
)
db.pedidos.findOne({ "cliente._id": 24 }, { _id: 0, cliente: 1 })
