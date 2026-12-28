function medir(nivel) {
  db.setProfilingLevel(nivel)
  const inicio = Date.now()
  for (let i = 0; i < 2000; i++) db.pedidos.findOne({ _id: 50001 + i })
  return Date.now() - inicio
}
const apagado = [], completo = []
for (let vuelta = 0; vuelta < 5; vuelta++) {
  apagado.push(medir(0))
  completo.push(medir(2))
}
db.setProfilingLevel(1, { slowms: 100 })
const mediana = (tiempos) => tiempos.sort((a, b) => a - b)[2]
print(`Sin profiler: ${mediana(apagado)} ms`)
print(`En nivel 2:   ${mediana(completo)} ms`)
print(`\nOperaciones guardadas: ${db.system.profile.countDocuments()}`)
