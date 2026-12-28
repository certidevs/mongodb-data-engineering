db.productos.insertOne({ _id: 901, nombre: "Cantimplora", categoria: "Accesorios",
  precio: -5, stock: 10 })
db.productos.insertOne({ _id: 902, nombre: "Funda de saco", categoria: "Acampada",
  precio: "12,90", stock: 5 })
db.productos.find({}, { _id: 0, nombre: 1, precio: 1 }).sort({ precio: 1 }).limit(1)
db.productos.find({}, { _id: 0, nombre: 1, precio: 1 }).sort({ precio: -1 }).limit(1)
