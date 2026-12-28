db.productos.find({ nombre: /^Botas/ }, { _id: 0, nombre: 1 })
db.productos.countDocuments({ nombre: /^botas/ })
db.productos.countDocuments({ nombre: /^botas/i })
