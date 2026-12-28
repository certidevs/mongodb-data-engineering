const todas = db.resenas.find({ producto_id: 101 }, { _id: 0, producto_id: 0 }).toArray()
db.productos.updateOne({ _id: 101 }, { $set: { resenas: todas } })
print(bsonsize(db.productos.findOne({ _id: 101 })), "bytes con todas las reseñas")
const ultimas = db.resenas.find({ producto_id: 101 }, {
  _id: 0, producto_id: 0
}).sort({ fecha: -1 }).limit(3).toArray()
db.productos.updateOne({ _id: 101 },
  { $set: { ultimas_resenas: ultimas }, $unset: { resenas: "" } })
print(bsonsize(db.productos.findOne({ _id: 101 })), "bytes con las tres últimas")
