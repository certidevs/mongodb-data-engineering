db.clientes.createIndex(
  { email: 1 },
  { unique: true, partialFilterExpression: { email: { $gt: "" } } }
)
db.clientes.insertOne({ _id: 9001, email: "irene.serrano.23@example.com" })
db.clientes.insertOne({ _id: 9002, email: null })
trabajo(db.clientes.find({ email: "irene.serrano.23@example.com" }))
