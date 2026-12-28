const cancelados = { estado: "Cancelado", fecha: { $lt: ISODate("2025-01-01") } }
db.pedidos.countDocuments(cancelados)
db.pedidos.find(cancelados, { fecha: 1, estado: 1 }).limit(2)
db.pedidos.deleteMany(cancelados)
db.pedidos.countDocuments(cancelados)
db.pedidos.countDocuments()
