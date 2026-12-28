const ventas = db.pedidos.explain("executionStats").aggregate([
  { $match: { fecha: { $gte: ISODate("2025-12-24") } } },
  { $group: { _id: "$canal", total: { $sum: "$total" } } }
])
etapas(ventas.queryPlanner.winningPlan.queryPlan)
cifras(ventas)
