function diciembre(coleccion) {
  return db[coleccion].findOne({ _id: ISODate("2025-12-01") }).ventas
}

db.pedidos.updateOne(
  { _id: 56270 }, { $set: { estado: "Devuelto" } })

diciembre("ventas_mensuales_vista")

diciembre("ventas_mensuales_guardadas")

db.pedidos.aggregate([
  { $match: { fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") } } },
  ...ventasPorMes,
  guardar
])

diciembre("ventas_mensuales_guardadas")

db.pedidos.updateOne(
  { _id: 56270 }, { $set: { estado: "Entregado" } })
db.pedidos.aggregate([...ventasPorMes, guardar])
