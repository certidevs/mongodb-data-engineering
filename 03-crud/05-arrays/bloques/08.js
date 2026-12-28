db.pedidos.updateOne(
  { _id: 50021 },
  { $set: { "lineas.$[l].descuento": 0.2 } },
  { arrayFilters: [{ "l.producto_id": 131 }] }
)
db.pedidos.findOne({ _id: 50021 }, { lineas: 1 })
