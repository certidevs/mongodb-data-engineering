db.contadores.insertOne({ _id: "pedidos", valor: 56273 })
db.contadores.findOneAndUpdate({ _id: "pedidos" }, { $inc: { valor: 1 } })
db.contadores.findOneAndUpdate(
  { _id: "pedidos" }, { $inc: { valor: 1 } }, { returnDocument: "after" }
)
