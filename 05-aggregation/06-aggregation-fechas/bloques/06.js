db.pedidos.aggregate([
  { $match: { estado: "Entregado", "cliente._id": 141 } },
  { $group: { _id: "$cliente._id",
      primero: { $min: "$fecha" }, ultimo: { $max: "$fecha" } } },
  { $set: { dias: { $dateDiff: {
      startDate: "$primero", endDate: "$ultimo", unit: "day" } } } }
])

db.aggregate([
  { $documents: [
      { inicio: ISODate("2025-03-01T23:50:00Z"), fin: ISODate("2025-03-02T00:10:00Z") }
  ] },
  { $set: { dias: { $dateDiff: { startDate: "$inicio", endDate: "$fin", unit: "day" } } } }
])
