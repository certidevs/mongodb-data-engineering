db.ajustes.updateOne(
  { _id: "envio" }, { $set: { gratisDesde: Decimal128("50") } }, { upsert: true }
)
db.productos.updateOne(
  { nombre: "Botas Anetto" }, { $set: { precio: Decimal128("139.90") } }, { upsert: true }
)
db.productos.findOne({ nombre: "Botas Anetto" })
