db.pedidos.countDocuments({ canal: { $in: ["Web", "App"] } })
db.productos.find(
  { $or: [{ precio: { $lt: 20 } }, { stock: { $lt: 5 } }] },
  { _id: 0, nombre: 1, precio: 1, stock: 1 }
)
