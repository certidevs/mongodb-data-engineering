db.clientes.countDocuments()
db.clientes.countDocuments({ captacion: "Boletín" })
db.clientes.countDocuments({ "direccion.ciudad": "Madrid" })
db.clientes.countDocuments({ captacion: "Boletín", "direccion.ciudad": "Madrid" })
