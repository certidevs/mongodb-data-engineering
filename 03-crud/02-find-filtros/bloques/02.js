db.clientes.countDocuments({ email: { $exists: false } })
db.clientes.countDocuments({ email: null })
db.clientes.countDocuments({ email: { $type: "null" } })
db.clientes.find({ email: null }, { nombre: 1, email: 1 }).limit(4)
