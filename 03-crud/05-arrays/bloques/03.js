db.productos.countDocuments({ tallas: "42" })
db.productos.countDocuments({ tallas: { $all: ["36", "46"] } })
db.productos.countDocuments({ tallas: { $size: 5 } })
const cinco = { tallas: { $size: 5 } }
db.productos.find(cinco, { _id: 0, nombre: 1, tallas: 1 }).limit(2)
