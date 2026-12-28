const ultimas = db.resenas.find({ producto_id: 101 }, {
  _id: 0, producto_id: 0
}).sort({ fecha: -1 }).limit(3).toArray()
db.productos.updateOne({ _id: 101 }, { $set: { ultimas_resenas: ultimas } })
const lara = { autor: "Lara P.", fecha: ISODate("2025-12-18"), puntuacion: 5 }
const hugo = { autor: "Hugo T.", fecha: ISODate("2025-12-20"), puntuacion: 3 }
db.resenas.insertMany([{ producto_id: 101, ...lara }, { producto_id: 101, ...hugo }])
db.productos.updateOne({ _id: 101 }, {
  $push: { ultimas_resenas: { $each: [lara, hugo], $sort: { fecha: -1 }, $slice: 3 } }
})
db.productos.findOne({ _id: 101 }).ultimas_resenas.map((r) => r.autor)
