db.cobros.insertOne({
  pedido_id: 999999,
  importe: Decimal128("158.80")
})
db.pedidos.findOne({ _id: 999999 })
