db.pedidos.updateOne(
  { _id: 50105, "lineas.producto_id": 131 },
  { $set: { "lineas.$.unidades": 1 } }
)
db.pedidos.updateOne(
  { _id: 50105 },
  { $set: { "lineas.$[l].descuento": 0.1 } },
  { arrayFilters: [{ "l.descuento": 0 }] }
)
db.pedidos.findOne({ _id: 50105 }, { _id: 0, lineas: 1 })
