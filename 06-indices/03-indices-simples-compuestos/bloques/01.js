const entregados = (minimo) => db.pedidos.find(
  { estado: "Entregado", total: { $gte: Decimal128(minimo) } }
).sort({ fecha: -1 }).limit(20)
