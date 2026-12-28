db.recogidas.findOne({ ciudad: "avila" })
db.recogidas.find({ ciudad: "avila" }).collation({ locale: "es", strength: 1 })
