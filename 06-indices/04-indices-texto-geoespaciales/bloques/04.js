db.productos.find(
  { $text: { $search: "mochila" }, precio: { $lt: Decimal128("60") } },
  { _id: 0, nombre: 1, precio: 1 }
)
