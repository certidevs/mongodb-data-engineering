0.1 + 0.2
db.pruebas.insertOne({
  _id: 2,
  d: [0.1, 0.2],
  m: [Decimal128("0.1"), Decimal128("0.2")]
})
db.pruebas.findOne(
  { _id: 2 },
  { _id: 0, conDouble: { $sum: "$d" }, conDecimal: { $sum: "$m" } }
)
Decimal128(19.99)
Decimal128("19.99")
