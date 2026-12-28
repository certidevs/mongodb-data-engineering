db.tiendas.find(
  { punto: { $near: { $geometry: malaga, $maxDistance: 300000 } } }, { _id: 1 }
)
