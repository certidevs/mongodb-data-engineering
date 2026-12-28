const recientes = { fecha: { $gte: ISODate("2025-12-24") } }
db.pedidos.find(recientes).sort({ fecha: -1 })
