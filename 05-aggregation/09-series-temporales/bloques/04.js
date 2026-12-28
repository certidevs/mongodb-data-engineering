db.lecturas_temperatura.updateOne(
  { "meta.sensor": "camara-01" }, { $set: { "meta.almacen": "huesca" } })

db.lecturas_temperatura.updateMany(
  { "meta.sensor": "camara-01" }, { $set: { temperatura: 20 } })

db.lecturas_temperatura.watch().tryNext()

db.createCollection("lecturas_validadas", {
  timeseries: { timeField: "momento" },
  validator: { temperatura: { $type: "number" } }
})
