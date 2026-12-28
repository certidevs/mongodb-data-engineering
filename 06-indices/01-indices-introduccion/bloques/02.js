const trabajo = (consulta) => {
  const plan = consulta.explain("executionStats")
  const datos = plan.executionStats
  return {
    devueltos: datos.nReturned,
    claves: datos.totalKeysExamined,
    leidos: datos.totalDocsExamined,
    etapa: plan.queryPlanner.winningPlan.stage
  }
}
