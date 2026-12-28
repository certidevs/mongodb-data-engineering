db.tiendas.createIndex({ punto: "2dsphere" })
db.tiendas.find({ punto: { $near: { $geometry: malaga } } }, { _id: 1 }).limit(3)
