db.clientes.find({ email: { $ne: null } }, { _id: 0, nombre: 1, email: 1 }).limit(3)
