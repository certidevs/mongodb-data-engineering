cronometrar(() => sesion.withTransaction(() => {
  tienda.clientes.updateOne({ _id: 141 }, { $set: { "direccion.ciudad": "Zaragoza" } })
  tienda.pedidos.updateMany({ "cliente._id": 141 },
    { $set: { "cliente.ciudad": "Zaragoza" } })
}))
sesion.endSession()
