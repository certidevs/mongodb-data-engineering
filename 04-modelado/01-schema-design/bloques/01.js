db.pedidos.countDocuments()
db.pedidos.countDocuments({
  fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") }
})
db.resenas.countDocuments()
