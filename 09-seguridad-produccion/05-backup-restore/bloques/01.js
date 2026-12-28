db.pedidos.insertMany([
  { _id: 56274, fecha: new Date(), canal: "Web", estado: "Pendiente",
    total: Decimal128("129.00") },
  { _id: 56275, fecha: new Date(), canal: "App", estado: "Pendiente",
    total: Decimal128("46.50") }
])
db.pedidos.deleteMany({ fecha: { $lt: ISODate("2025-01-01") } })
db.pedidos.countDocuments()
