db.pedidos.hideIndex("estado_1_fecha_-1")
coste(db.pedidos.find({ estado: "Pendiente" }).sort({ fecha: 1 }))
coste(db.pedidos.find({ fecha: { $gte: ISODate("2025-12-30") } }))
db.pedidos.unhideIndex("estado_1_fecha_-1")
