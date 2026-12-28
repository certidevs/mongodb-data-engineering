const otro = [
  { _id: 56277, canal: "Tienda", total: Decimal128("15.90") },
  { _id: 56274, canal: "Web", total: Decimal128("122.90") },
  { _id: 56278, canal: "Tienda", total: Decimal128("42.90") }
]
db.pedidos.insertMany(otro, { ordered: false })
db.pedidos.countDocuments({ _id: { $gt: 56276 } })
