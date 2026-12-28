const r = db.pruebas.insertOne({ nota: "sin _id" })
r.insertedId
r.insertedId.getTimestamp()
db.pruebas.insertOne({ _id: [1, 2] })
db.productos.insertOne({ _id: 104 })
