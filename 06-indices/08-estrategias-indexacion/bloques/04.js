const coste = (consulta) => {
  const e = consulta.explain("executionStats")
  const plan = JSON.stringify(e.queryPlanner.winningPlan)
  const indice = (plan.match(/"indexName":"([^"]+)"/) || [])[1] ?? "ninguno"
  const s = e.executionStats
  return { indice, claves: s.totalKeysExamined, docs: s.totalDocsExamined }
}

coste(db.pedidos.find({ estado: "Cancelado" }))
db.pedidos.hideIndex("estado_1")
coste(db.pedidos.find({ estado: "Cancelado" }))
