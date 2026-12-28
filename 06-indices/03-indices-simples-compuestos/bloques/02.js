const coste = (consulta) => {
  const informe = consulta.explain("executionStats")
  const plan = JSON.stringify(informe.queryPlanner.winningPlan)
  const cifras = informe.executionStats
  return { devueltos: cifras.nReturned, claves: cifras.totalKeysExamined,
    documentos: cifras.totalDocsExamined, sort: plan.includes('"SORT"') }
}
