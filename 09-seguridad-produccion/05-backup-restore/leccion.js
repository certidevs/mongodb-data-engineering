// Copias de seguridad y restauración
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. El desastre ===

db.pedidos.insertMany([
  { _id: 56274, fecha: new Date(), canal: "Web", estado: "Pendiente",
    total: Decimal128("129.00") },
  { _id: 56275, fecha: new Date(), canal: "App", estado: "Pendiente",
    total: Decimal128("46.50") }
])
db.pedidos.deleteMany({ fecha: { $lt: ISODate("2025-01-01") } })
db.pedidos.countDocuments()

// === 2. Restaurar al lado y comparar ===

const copia = db.getSiblingDB("recuperacion")
db.pedidos.countDocuments()
copia.pedidos.countDocuments()
copia.pedidos.getIndexes().map((indice) => indice.name)

// === 3. Devolver solo lo que falta ===

copia.pedidos.aggregate([
  { $merge: { into: { db: "brujula", coll: "pedidos" },
              whenMatched: "keepExisting", whenNotMatched: "insert" } }
])
db.pedidos.countDocuments()
db.pedidos.countDocuments({ _id: { $gt: 56273 } })
copia.dropDatabase()

// === 4. Tu turno ===

db.pedidos.updateMany({ canal: "Web" }, { $set: { estado: "Cancelado" } })
