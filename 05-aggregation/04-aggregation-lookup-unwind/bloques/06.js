function medir() {
  const union = db.clientes.explain("executionStats").aggregate(cruce).stages.find(
  e => e.$lookup)
  const tiempos = []
  for (let i = 0; i < 5; i++) {
    const inicio = Date.now()
    db.clientes.aggregate(cruce).toArray()
    tiempos.push(Date.now() - inicio)
  }
  return {
    documentos: Number(union.totalDocsExamined),
    recorridos: Number(union.collectionScans),
    ms: Math.min(...tiempos)
  }
}

medir()

db.pedidos.createIndex({ "cliente._id": 1 })

medir()
