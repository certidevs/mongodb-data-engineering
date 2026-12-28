db.productos.updateOne({ _id: 101 }, { $push: { tallas: "47" } })
db.productos.updateOne({ _id: 101 }, { $addToSet: { tallas: "47" } })
db.productos.updateOne({ _id: 101 }, { $pull: { tallas: "36" } })
db.productos.findOne({ _id: 101 }, { _id: 0, tallas: 1 })
