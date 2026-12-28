function ruta(filtro) {
  const plan = db.pedidos.find(filtro).explain().queryPlanner.winningPlan
  return { etapa: plan.stage, shards: plan.shards.map((s) => s.shardName) }
}
ruta({ "cliente._id": 12 })
ruta({ estado: "Cancelado" })
