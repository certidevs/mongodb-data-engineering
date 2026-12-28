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
