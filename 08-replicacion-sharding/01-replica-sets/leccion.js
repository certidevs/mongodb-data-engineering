// Replica sets en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Leer rs.status() por partes ===

const s = rs.status()
({ set: s.set, term: s.term, majorityVoteCount: s.majorityVoteCount })
s.members.map(({ name, stateStr, health, syncSourceHost }) =>
  ({ name, stateStr, health, syncSourceHost }))

// === 2. El nodo caído vuelve y se pone al día ===

db.pedidos.countDocuments({ _id: { $gte: 60000 } })
rs.status().members.map(({ name, stateStr, syncSourceHost }) =>
  ({ name, stateStr, syncSourceHost }))

use local
db.oplog.rs.find(
  { ns: "brujula.pedidos", op: "i" },
  { _id: 0, op: 1, ns: 1, o: 1, ts: 1 }
).sort({ $natural: -1 }).limit(1)
rs.printReplicationInfo()

// === 3. Dos nodos caídos: se lee y no se escribe ===

db.hello().isWritablePrimary
db.pedidos.countDocuments()
db.pedidos.insertOne({ _id: 60031, canal: "Web" })
