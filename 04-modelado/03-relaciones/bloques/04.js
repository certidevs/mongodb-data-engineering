db.recomendaciones.insertMany([
  { ruta_id: "aneto", producto_id: 102, motivo: "Admiten crampones", imprescindible: true },
  { ruta_id: "aneto", producto_id: 130, motivo: "Hay nieve arriba", imprescindible: true },
  { ruta_id: "aneto", producto_id: 131, motivo: "Alivian las rodillas",
    imprescindible: false },
  { ruta_id: "moncayo", producto_id: 131, motivo: "Bajada con piedra",
    imprescindible: false }
])
db.recomendaciones.find({ ruta_id: "aneto", imprescindible: true },
  { _id: 0, producto_id: 1, motivo: 1 })
db.recomendaciones.find({ producto_id: 131 }, { _id: 0, ruta_id: 1, motivo: 1 })
