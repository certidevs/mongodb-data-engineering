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
