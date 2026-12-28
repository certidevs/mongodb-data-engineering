db.productos.updateOne({ _id: 101 }, { $set: { "caracteristicas.peso": "460 g" } })
db.productos.updateOne({ _id: 102 }, { $set: { caracteristicas: { peso: "650 g" } } })
db.productos.findOne({ _id: 101 }, { _id: 0, caracteristicas: 1 })
db.productos.findOne({ _id: 102 }, { _id: 0, caracteristicas: 1 })
