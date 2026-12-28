const lote = [
  { _id: 56275, canal: "Tienda", total: Decimal128("29.90") },
  { _id: 56274, canal: "Web", total: Decimal128("122.90") },
  { _id: 56276, canal: "Tienda", total: Decimal128("13.50") }
]
db.pedidos.insertMany(lote)
db.pedidos.countDocuments({ _id: { $gt: 56274 } })
