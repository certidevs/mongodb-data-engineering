// Sharding en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Un clúster en tu ordenador ===

db.adminCommand({ listShards: 1 }).shards.map(({ _id, host }) => ({ _id, host }))
sh.isConfigShardEnabled()

// === 2. Repartir los pedidos ===

db.pedidos.createIndex({ "cliente._id": "hashed" })
sh.shardAndDistributeCollection("brujula.pedidos", { "cliente._id": "hashed" }).ok
db.pedidos.getShardDistribution()

// === 3. Con la clave y sin ella ===

function ruta(filtro) {
  const plan = db.pedidos.find(filtro).explain().queryPlanner.winningPlan
  return { etapa: plan.stage, shards: plan.shards.map((s) => s.shardName) }
}
ruta({ "cliente._id": 12 })
ruta({ estado: "Cancelado" })

// === 4. Lo que cuesta ===

db.pedidos.createIndex({ fecha: 1, _id: 1 }, { unique: true })

// === 5. Tu turno ===

ruta({ "cliente._id": 12, canal: "App" })
ruta({ "cliente._id": { $in: [12, 13, 14, 15] } })
ruta({ "cliente._id": { $gt: 1000 } })
