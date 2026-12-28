// Estrategias de indexación en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Los índices que se han ido acumulando ===

db.pedidos.createIndex({ estado: 1 })
db.pedidos.createIndex({ estado: 1, fecha: -1 })
db.pedidos.createIndex({ "cliente._id": 1 })
db.pedidos.createIndex({ "cliente._id": 1, fecha: -1 })
db.pedidos.createIndex({ canal: 1 })
db.pedidos.createIndex({ total: 1 })

db.pedidos.find({ "cliente._id": 23 }).sort({ fecha: -1 }).itcount()
db.pedidos.find({ "cliente._id": 67 }).itcount()
db.pedidos.find({ estado: "Devuelto" }).sort({ fecha: -1 }).limit(20).itcount()
db.pedidos.find({ estado: "Cancelado" }).itcount()
db.pedidos.find({ canal: "Web", fecha: { $gte: ISODate("2025-12-24") } }).itcount()

// === 2. ¿Cuáles se usan y cuánto ocupan? ===

const informe = () => {
  db.adminCommand({ fsync: 1 })
  const etapa = { $collStats: { storageStats: { scale: 1024 } } }
  const datos = db.pedidos.aggregate([etapa]).toArray()[0]
  return db.pedidos.aggregate([{ $indexStats: {} }]).toArray()
    .map((i) => ({ indice: i.name, usos: Number(i.accesses.ops),
      KB: datos.storageStats.indexSizes[i.name] }))
    .sort((a, b) => a.indice.localeCompare(b.indice))
}
console.table(informe())

// === 3. Uno que sobra aunque se use ===

const coste = (consulta) => {
  const e = consulta.explain("executionStats")
  const plan = JSON.stringify(e.queryPlanner.winningPlan)
  const indice = (plan.match(/"indexName":"([^"]+)"/) || [])[1] ?? "ninguno"
  const s = e.executionStats
  return { indice, claves: s.totalKeysExamined, docs: s.totalDocsExamined }
}

coste(db.pedidos.find({ estado: "Cancelado" }))
db.pedidos.hideIndex("estado_1")
coste(db.pedidos.find({ estado: "Cancelado" }))

db.pedidos.dropIndex("estado_1")

// === 4. Un índice solo para los pendientes ===

db.pedidos.updateMany(
  { fecha: { $gte: ISODate("2025-12-24") } },
  { $set: { estado: "Pendiente" } }
)

db.pedidos.createIndex(
  { fecha: 1 },
  { name: "pendientes", partialFilterExpression: { estado: "Pendiente" } }
)
db.pedidos.validate().keysPerIndex
console.table(informe())

db.pedidos.hideIndex("estado_1_fecha_-1")
coste(db.pedidos.find({ estado: "Pendiente" }).sort({ fecha: 1 }))
coste(db.pedidos.find({ fecha: { $gte: ISODate("2025-12-30") } }))
db.pedidos.unhideIndex("estado_1_fecha_-1")

db.pedidos.dropIndex("pendientes")

// === 5. Carritos que caducan solos ===

db.carritos.drop()
db.carritos.insertMany([
  { _id: 1, cliente_id: 23, actualizado: new Date(Date.now() - 2 * 86400000) },
  { _id: 2, cliente_id: 67, actualizado: new Date() }
])
db.carritos.createIndex({ actualizado: 1 }, { expireAfterSeconds: 86400 })
sleep(70000)
db.carritos.find()

// === 6. Un índice para las características ===

db.productos.createIndex({ "caracteristicas.$**": 1 })
db.productos.validate().keysPerIndex
coste(db.productos.find({ "caracteristicas.impermeabilidad": { $exists: true } }))

// === 7. Usar un índice no siempre compensa ===

coste(db.pedidos.find({ estado: "Entregado" }))
coste(db.pedidos.find({ estado: "Entregado" }).hint({ $natural: 1 }))
