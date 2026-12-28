function ruta(filtro) {
  const plan = db.pedidos.find(filtro).explain().queryPlanner.winningPlan
  return { etapa: plan.stage, shards: plan.shards.map((s) => s.shardName) }
}
ruta({ fecha: { $gte: ISODate("2025-12-01") } })
ruta({ "cliente._id": 12 })
