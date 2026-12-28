db.rutas.find().forEach((r) => db.productos.updateMany(
  { _id: { $in: r.productos } }, { $addToSet: { rutas: r._id } }
))
db.productos.findOne({ _id: 131 }, { _id: 0, nombre: 1, rutas: 1 })
db.productos.find({ rutas: "aneto" }, { _id: 0, nombre: 1 })
