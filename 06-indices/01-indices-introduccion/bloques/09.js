db.clientes.createIndex({ email: 1 }, { unique: true })
db.clientes.countDocuments({ email: null })
