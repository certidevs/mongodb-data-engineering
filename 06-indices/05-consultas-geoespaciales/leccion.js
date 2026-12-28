// Consultas geoespaciales
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Seis tiendas con su punto ===

db.tiendas.drop()
const punto = (lon, lat) => ({ type: "Point", coordinates: [lon, lat] })
db.tiendas.insertMany([
  { _id: "Madrid", punto: punto(-3.704, 40.417), disponibles: [101, 123] },
  { _id: "Barcelona", punto: punto(2.173, 41.385), disponibles: [101, 121] },
  { _id: "Valencia", punto: punto(-0.376, 39.47), disponibles: [123] },
  { _id: "Sevilla", punto: punto(-5.984, 37.389), disponibles: [101, 121] },
  { _id: "Bilbao", punto: punto(-2.935, 43.263), disponibles: [121, 123] },
  { _id: "Zaragoza", punto: punto(-0.877, 41.649), disponibles: [101] }
])

// === 2. Sin índice, $near falla ===

// Da error a propósito: unable to find index for $geoNear query
const malaga = punto(-4.421, 36.721)
db.tiendas.find({ punto: { $near: { $geometry: malaga } } })

// === 3. El índice 2dsphere ordena por cercanía ===

db.tiendas.createIndex({ punto: "2dsphere" })
db.tiendas.find({ punto: { $near: { $geometry: malaga } } }, { _id: 1 }).limit(3)

db.tiendas.find(
  { punto: { $near: { $geometry: malaga, $maxDistance: 300000 } } }, { _id: 1 }
)

// === 4. La distancia con $geoNear ===

const cercanas = (desde, filtro = {}) => db.tiendas.aggregate([
  { $geoNear: {
      near: desde, distanceField: "km", distanceMultiplier: 0.001, query: filtro
  } },
  { $project: { km: { $round: ["$km", 0] } } }
])
cercanas(malaga)

// === 5. La más cercana que tiene el saco ===

cercanas(malaga, { disponibles: 123 })

// === 6. La longitud va primero ===

db.tiendas.insertOne({ _id: "Madrid mal", punto: punto(40.417, -3.704) })
cercanas(malaga, { _id: { $in: ["Madrid", "Madrid mal"] } })
db.tiendas.deleteOne({ _id: "Madrid mal" })

// === 7. Las tiendas de una zona de reparto ===

const levante = { type: "Polygon", coordinates: [[
  [-1.8, 38.5], [1.0, 38.5], [3.5, 41.5], [3.5, 42.5], [-1.8, 42.5], [-1.8, 38.5]
]] }
db.tiendas.find({ punto: { $geoWithin: { $geometry: levante } } }, { _id: 1 })
