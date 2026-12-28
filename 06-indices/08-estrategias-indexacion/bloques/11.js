db.productos.createIndex({ "caracteristicas.$**": 1 })
db.productos.validate().keysPerIndex
coste(db.productos.find({ "caracteristicas.impermeabilidad": { $exists: true } }))
