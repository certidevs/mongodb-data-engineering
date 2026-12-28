db.recogidas.insertMany([
  { _id: 1, ciudad: "Zaragoza" }, { _id: 2, ciudad: "Ávila" },
  { _id: 3, ciudad: "Barcelona" }, { _id: 4, ciudad: "Bilbao" }
])
db.recogidas.find().sort({ ciudad: 1 })
db.recogidas.find().sort({ ciudad: 1 }).collation({ locale: "es" })
