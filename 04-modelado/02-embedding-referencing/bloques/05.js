const pedido = db.pedidos.findOne({ _id: 50001 })
pedido.cliente
db.clientes.findOne({ _id: pedido.cliente._id },
  { _id: 0, nombre: 1, email: 1, fecha_alta: 1 })
