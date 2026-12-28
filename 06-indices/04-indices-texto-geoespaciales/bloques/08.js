db.tiendas.drop()
db.tiendas.insertMany([
  { nombre: "Brújula Bilbao", punto: { type: "Point", coordinates: [-2.935, 43.263] } },
  { nombre: "Brújula Zaragoza", punto: { type: "Point", coordinates: [-0.877, 41.649] } },
  { nombre: "Brújula Madrid", punto: { type: "Point", coordinates: [-3.704, 40.417] } }
])
db.tiendas.createIndex({ punto: "2dsphere" })
const cliente = { type: "Point", coordinates: [-0.376, 39.47] }
db.tiendas.find({ punto: { $near: { $geometry: cliente } } }, { _id: 0, nombre: 1 })
