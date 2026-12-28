copia.pedidos.aggregate([
  { $merge: { into: { db: "brujula", coll: "pedidos" },
              whenMatched: "keepExisting", whenNotMatched: "insert" } }
])
db.pedidos.countDocuments()
db.pedidos.countDocuments({ _id: { $gt: 56273 } })
copia.dropDatabase()
