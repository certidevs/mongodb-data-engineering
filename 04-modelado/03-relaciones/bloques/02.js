const ruta = db.rutas.findOne({ _id: "moncayo" })
db.productos.find({ _id: { $in: ruta.productos } }, { _id: 0, nombre: 1 })
db.rutas.find({ productos: 131 }, { _id: 0, nombre: 1 })
