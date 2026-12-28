const sesion = db.getMongo().startSession()
const tienda = sesion.getDatabase("brujula")
sesion.withTransaction(() => {
  tienda.clientes.updateOne({ _id: 141 }, { $set: { "direccion.ciudad": "Zaragoza" } })
  throw new Error("se ha caído la conexión")
})
db.clientes.findOne({ _id: 141 }, { _id: 0, "direccion.ciudad": 1 })
