db.rutas.deleteOne({ _id: "aneto" })
const vivas = db.rutas.distinct("_id")
db.productos.find({ rutas: { $elemMatch: { $nin: vivas } } },
  { _id: 0, nombre: 1, rutas: 1 })
db.recomendaciones.find({ ruta_id: { $nin: vivas } },
  { _id: 0, ruta_id: 1, producto_id: 1 })
