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
