db.productos.find({}, { nombre: 1, categoria: 1 }).sort({ categoria: 1 }).limit(5)
db.productos.find({}, { nombre: 1, categoria: 1 }).sort({ categoria: 1 }).skip(5).limit(5)
