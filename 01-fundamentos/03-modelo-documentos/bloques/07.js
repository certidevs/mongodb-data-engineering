db.pruebas.insertOne({ _id: 3, p: 24.00, q: 24.50 })
db.pruebas.findOne({ _id: 3 }, { _id: 0, p: { $type: "$p" }, q: { $type: "$q" } })
