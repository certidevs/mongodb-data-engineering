db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      canal: { $in: ["Web", "App"] },
      fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") }
  } },
  { $count: "pedidos" }
])
