// Introducción a los índices en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Contar el trabajo de una consulta ===

db.pedidos.find({ "cliente._id": 23 }, { fecha: 1, total: 1 })

const trabajo = (consulta) => {
  const plan = consulta.explain("executionStats")
  const datos = plan.executionStats
  return {
    devueltos: datos.nReturned,
    claves: datos.totalKeysExamined,
    leidos: datos.totalDocsExamined,
    etapa: plan.queryPlanner.winningPlan.stage
  }
}

trabajo(db.pedidos.find({ "cliente._id": 23 }))

// === 2. Qué es un índice ===

db.pedidos.createIndex({ "cliente._id": 1 })
trabajo(db.pedidos.find({ "cliente._id": 23 }))

// === 3. El índice de _id y los tuyos ===

db.pedidos.getIndexes()

// Da error a propósito: Index already exists with a different name: cliente._id_1
// Da error a propósito: cannot drop _id index
db.pedidos.createIndex({ "cliente._id": 1 }, { name: "por_cliente" })
db.pedidos.dropIndex("_id_")

// === 4. Lo que cuesta un índice ===

db.adminCommand({ fsync: 1 }).ok
({ bytes: db.pedidos.totalIndexSize() })

db.sin_indices.drop()
db.con_indices.drop()
db.system.profile.drop()
for (const campo of ["fecha", "estado", "canal", "total"]) {
  db.con_indices.createIndex({ [campo]: 1 })
}
const todos = db.pedidos.find().toArray()
db.setProfilingLevel(2).ok
db.sin_indices.insertMany(todos).acknowledged
db.con_indices.insertMany(todos).acknowledged
db.setProfilingLevel(0).ok
db.system.profile.find({ op: "insert" }, { _id: 0, ns: 1, keysInserted: 1 })

// === 5. Un correo que no se repite ===

// Da error a propósito: Index build failed: E11000 duplicate key error
db.clientes.createIndex({ email: 1 }, { unique: true })
db.clientes.countDocuments({ email: null })

// Da error a propósito: E11000 duplicate key error collection: brujula.clientes index: email_1 dup key: { email: "irene.serrano.23@example.com" }
db.clientes.createIndex(
  { email: 1 },
  { unique: true, partialFilterExpression: { email: { $gt: "" } } }
)
db.clientes.insertOne({ _id: 9001, email: "irene.serrano.23@example.com" })
db.clientes.insertOne({ _id: 9002, email: null })
trabajo(db.clientes.find({ email: "irene.serrano.23@example.com" }))
