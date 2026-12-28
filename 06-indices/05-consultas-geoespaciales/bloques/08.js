const levante = { type: "Polygon", coordinates: [[
  [-1.8, 38.5], [1.0, 38.5], [3.5, 41.5], [3.5, 42.5], [-1.8, 42.5], [-1.8, 38.5]
]] }
db.tiendas.find({ punto: { $geoWithin: { $geometry: levante } } }, { _id: 1 })
