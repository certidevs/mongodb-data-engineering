db.productos.find({}, { _id: 0, nombre: 1, precio: 1 }).sort({ precio: -1 }).limit(3)
