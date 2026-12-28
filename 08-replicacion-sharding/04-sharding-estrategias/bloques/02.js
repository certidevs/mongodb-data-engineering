function analizar(clave) {
  const opciones = { keyCharacteristics: true, readWriteDistribution: false }
  const r = db.pedidos.analyzeShardKey(clave, opciones).keyCharacteristics
  return {
    clave: Object.keys(clave)[0],
    distintos: Number(r.numDistinctValues),
    masRepetido: Number(r.mostCommonValues[0].frequency),
    crecimiento: r.monotonicity.type,
  }
}
[{ _id: 1 }, { fecha: 1 }, { "cliente._id": 1 }, { estado: 1 }].map(analizar)
