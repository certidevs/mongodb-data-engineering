const dos = { producto_id: 131, unidades: 2 }
db.pedidos.countDocuments({ lineas: { $elemMatch: dos } })
const dosOMas = { producto_id: 131, unidades: { $gte: 2 } }
db.pedidos.countDocuments({ lineas: { $elemMatch: dosOMas } })
