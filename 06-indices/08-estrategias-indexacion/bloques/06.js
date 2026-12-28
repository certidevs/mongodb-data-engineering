db.pedidos.updateMany(
  { fecha: { $gte: ISODate("2025-12-24") } },
  { $set: { estado: "Pendiente" } }
)
