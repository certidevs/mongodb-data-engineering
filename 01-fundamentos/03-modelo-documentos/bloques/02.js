db.pruebas.insertOne({ _id: 1, a: 199.00, b: 199.50, c: Decimal128("199.00") })
db.pruebas.findOne(
  { _id: 1 },
  { _id: 0, a: { $type: "$a" }, b: { $type: "$b" }, c: { $type: "$c" } }
)
