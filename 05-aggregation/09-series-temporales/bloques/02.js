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
