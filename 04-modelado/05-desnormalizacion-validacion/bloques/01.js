db.productos.updateOne({ _id: 131 }, { $set: { precio: Decimal128("49.50") } })
db.productos.findOne({ _id: 131 }, { _id: 0, nombre: 1, precio: 1 })
db.pedidos.findOne({ _id: 50001 },
  { _id: 0, "lineas.nombre": 1, "lineas.precio": 1, total: 1 })
