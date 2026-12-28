db.productos.replaceOne(
  { _id: 135 }, { nombre: "Mapa plegable Pirineos", precio: Decimal128("14.50") }
)
db.productos.findOne({ _id: 135 })
