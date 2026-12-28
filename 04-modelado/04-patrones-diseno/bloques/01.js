const base = db.resenas.find({}, { _id: 0 }).toArray()
for (let i = 0; i < 500; i++) db.resenas.insertMany(base.map((r) => ({ ...r })))
db.resenas.createIndex({ producto_id: 1, fecha: -1 })

const catalogo = db.productos.find({}, { _id: 0 }).toArray()
for (let i = 0; i < 1000; i++) db.catalogo.insertMany(catalogo.map((p) => ({ ...p })))

print("reseñas:", db.resenas.countDocuments(), "catálogo:", db.catalogo.countDocuments())
