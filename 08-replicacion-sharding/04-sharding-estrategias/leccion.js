// Estrategias de shard key y escalado en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. El clúster de partida ===

db.pedidos.createIndex({ fecha: 1 })
db.pedidos.createIndex({ "cliente._id": 1 })
db.pedidos.createIndex({ estado: 1 })

// === 2. Preguntar a los datos ===

function analizar(clave) {
  const opciones = { keyCharacteristics: true, readWriteDistribution: false }
  const r = db.pedidos.analyzeShardKey(clave, opciones).keyCharacteristics
  return {
    clave: Object.keys(clave)[0],
    distintos: Number(r.numDistinctValues),
    masRepetido: Number(r.mostCommonValues[0].frequency),
    crecimiento: r.monotonicity.type,
  }
}
[{ _id: 1 }, { fecha: 1 }, { "cliente._id": 1 }, { estado: 1 }].map(analizar)

// === 3. Con la fecha, todo lo nuevo va al mismo shard ===

sh.shardAndDistributeCollection("brujula.pedidos", { fecha: 1 }, false,
  { numInitialChunks: 2 }).ok
function reparto() {
  return db.pedidos.aggregate([{ $collStats: { count: {} } }]).toArray()
    .map((s) => `${s.shard}: ${s.count}`).sort()
}
reparto()
const nuevos = Array.from({ length: 1000 }, (_, i) => ({
  _id: 70000 + i, fecha: new Date(), canal: "Web", estado: "Entregado",
  cliente: { _id: 1 + (i % 1200) }, total: Decimal128("49.90") }))
db.pedidos.insertMany(nuevos).acknowledged
reparto()

// === 4. Por rangos o por hash ===

function ruta(filtro) {
  const plan = db.pedidos.find(filtro).explain().queryPlanner.winningPlan
  return { etapa: plan.stage, shards: plan.shards.map((s) => s.shardName) }
}
ruta({ fecha: { $gte: ISODate("2025-12-01") } })
ruta({ "cliente._id": 12 })

// === 5. Cambiar de clave ===

sh.shardCollection("brujula.pedidos", { "cliente._id": "hashed" })

function cambiarClave(clave) {
  const inicio = Date.now()
  sh.reshardCollection("brujula.pedidos", clave)
  print((Date.now() - inicio) / 1000, "segundos")
}
cambiarClave({ "cliente._id": "hashed" })

ruta({ fecha: { $gte: ISODate("2025-12-01") } })
ruta({ "cliente._id": 12 })

// === 6. Retirar un shard ===

db.adminCommand({ startShardDraining: "sh1" }).ok
const estado = () => db.adminCommand({ shardDrainingStatus: "sh1" }).state
estado()
while (estado() !== "drainingComplete") sleep(1000); print("sh1", "vacío")
db.adminCommand({ commitShardRemoval: "sh1" }).ok
db.adminCommand({ listShards: 1 }).shards.map((s) => s._id)

// === 7. Tu turno ===

db.pedidos.createIndex({ canal: 1 })
analizar({ canal: 1 })
