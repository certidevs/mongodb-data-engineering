// Arquitectura de MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. La cadena de conexión ===

db.getMongo()

// === 2. Del cliente a mongod ===

({ proceso: db.serverStatus().process })
db.getSiblingDB("admin").aggregate([
  { $currentOp: { allUsers: false, idleConnections: true } },
  { $match: { "clientMetadata.driver.name": /mongosh|nodejs/ } },
  { $project: { _id: 0, driver: "$clientMetadata.driver" } }
]).toArray()
const h = db.hello();
({ setName: h.setName,
  isWritablePrimary: h.isWritablePrimary, hosts: h.hosts })

// === 3. WiredTiger, la caché y el diario ===

({
  motor: db.serverStatus().storageEngine.name,
  cacheMaxima: db.serverStatus().wiredTiger.cache["maximum bytes configured"]
})

// === 4. Cuánto ocupa de verdad ===

({
  datos: db.pedidos.dataSize(),
  disco: db.pedidos.storageSize()
})
const s = db.stats();
({
  datos: s.dataSize,
  disco: s.storageSize,
  indices: s.indexSize
})

// === 5. Tu turno ===

db.clientes.dataSize() / db.clientes.storageSize()
db.pedidos.dataSize() / db.pedidos.storageSize()
