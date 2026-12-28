db.productos.updateOne({ _id: 101 }, { $push: { tallas: { $each: ["47"], $slice: -11 } } })
db.productos.findOne({ _id: 101 }, { tallas: 1 })
