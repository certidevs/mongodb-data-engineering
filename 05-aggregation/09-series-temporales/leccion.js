// Colecciones de series temporales
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. La misma carga en dos colecciones ===

db.lecturas_normal.drop()
db.lecturas_temperatura.drop()

const inicio = ISODate("2025-11-01T00:00:00Z")
const lecturas = []
for (let i = 0; i < 30 * 24 * 60; i++) {
  const lectura = {
    momento: new Date(inicio.getTime() + i * 60000),
    meta: { almacen: "zaragoza", sensor: "camara-01" }
  }
  if (i % 10 !== 0) {
    const onda = 4 * Math.sin(2 * Math.PI * i / 1440)
    lectura.temperatura = Math.round((18 + onda + (i % 7) / 10) * 100) / 100
  }
  lecturas.push(lectura)
}

db.createCollection("lecturas_temperatura", {
  timeseries: { timeField: "momento", metaField: "meta", granularity: "minutes" }
})

db.lecturas_normal.insertMany(lecturas).acknowledged
db.lecturas_temperatura.insertMany(lecturas).acknowledged

db.lecturas_normal.countDocuments()
db.lecturas_temperatura.countDocuments()

// === 2. Cuánto ocupa y cuánto tarda ===

db.adminCommand({ fsync: 1 }).ok

const porHora = [
  { $group: {
      _id: { $dateTrunc: { date: "$momento", unit: "hour" } },
      media: { $avg: "$temperatura" }
  } },
  { $sort: { _id: 1 } }
]

function medir(coleccion) {
  const s = db[coleccion].aggregate([{ $collStats: { storageStats: {} } }])
    .toArray()[0].storageStats
  const tiempos = []
  for (let i = 0; i < 5; i++) {
    const inicio = Date.now()
    db[coleccion].aggregate(porHora).toArray()
    tiempos.push(Date.now() - inicio)
  }
  return {
    bytes_datos: s.storageSize,
    bytes_indices: s.totalIndexSize,
    ms: tiempos.sort((a, b) => a - b)[2]
  }
}

console.table({
  normal: medir("lecturas_normal"),
  series: medir("lecturas_temperatura")
})

db.lecturas_temperatura.aggregate(porHora).toArray().length

// === 3. Omitir el campo, no guardar null ===

db.getCollectionInfos({ name: "lecturas_temperatura" })[0].options

db.lecturas_temperatura.getIndexes()

db.lecturas_temperatura.countDocuments(
  { temperatura: { $exists: false } })

db.lecturas_temperatura.countDocuments(
  { temperatura: { $type: "null" } })

// === 4. Lo que no puedes hacer ===

// Da error a propósito: Cannot perform a non-multi update on a time-series collection
// Da error a propósito: Cannot perform an update on a time-series collection which updates a field that is not the metaField 'meta'
// Da error a propósito: Cannot run aggregation on timeseries with namespace brujula.lecturas_temperatura
// Da error a propósito: brujula.lecturas_validadas: 'timeseries' is not allowed with 'validator'
db.lecturas_temperatura.updateOne(
  { "meta.sensor": "camara-01" }, { $set: { "meta.almacen": "huesca" } })

db.lecturas_temperatura.updateMany(
  { "meta.sensor": "camara-01" }, { $set: { temperatura: 20 } })

db.lecturas_temperatura.watch().tryNext()

db.createCollection("lecturas_validadas", {
  timeseries: { timeField: "momento" },
  validator: { temperatura: { $type: "number" } }
})

// === 5. Borrar lo antiguo automáticamente ===

db.runCommand({ collMod: "lecturas_temperatura", expireAfterSeconds: 90 * 24 * 60 * 60 }).ok

sleep(70000); ({ restantes: db.lecturas_temperatura.countDocuments() })
