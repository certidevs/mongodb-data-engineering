db.getCollectionInfos({ name: "lecturas_temperatura" })[0].options

db.lecturas_temperatura.getIndexes()

db.lecturas_temperatura.countDocuments(
  { temperatura: { $exists: false } })

db.lecturas_temperatura.countDocuments(
  { temperatura: { $type: "null" } })
