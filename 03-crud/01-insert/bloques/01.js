const pedido = {
  fecha: new Date(), canal: "Web", estado: "Pendiente",
  cliente: { _id: 24, nombre: "Martín Marín", ciudad: "Barcelona" },
  lineas: [
    { producto_id: 131, nombre: "Bastones Veleta", unidades: 2,
      precio: Decimal128("46.50"), descuento: 0 },
    { producto_id: 133, nombre: "Cantimplora térmica Ésera", unidades: 1,
      precio: Decimal128("29.90"), descuento: 0 }
  ],
  total: Decimal128("122.90")
}
const respuesta = db.pedidos.insertOne(pedido)
respuesta
db.pedidos.findOne({ _id: respuesta.insertedId })
