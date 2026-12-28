db.productos.createIndex({ tallas: 1, colores: 1 })
db.productos.updateOne({ _id: 101 }, { $set: { colores: ["verde", "marrón"] } })
