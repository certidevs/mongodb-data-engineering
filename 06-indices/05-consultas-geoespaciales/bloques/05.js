const cercanas = (desde, filtro = {}) => db.tiendas.aggregate([
  { $geoNear: {
      near: desde, distanceField: "km", distanceMultiplier: 0.001, query: filtro
  } },
  { $project: { km: { $round: ["$km", 0] } } }
])
cercanas(malaga)
