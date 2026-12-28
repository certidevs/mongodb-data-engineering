bsonsize(db.clientes.findOne({ _id: 141 }))
db.clientes.updateOne({ _id: 141 }, { $push: { direcciones: { $each: [
  { calle: "Gran Vía 12", ciudad: "Valencia" },
  { calle: "Mayor 3", ciudad: "Sevilla" }
] } } })
bsonsize(db.clientes.findOne({ _id: 141 }))
