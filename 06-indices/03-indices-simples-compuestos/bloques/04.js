db.pedidos.dropIndex("estado_1")
const esr = { estado: 1, fecha: -1, total: 1 }
db.pedidos.createIndex(esr)
db.pedidos.find({ estado: "Entregado" }).hint(esr).returnKey(true).limit(5)
