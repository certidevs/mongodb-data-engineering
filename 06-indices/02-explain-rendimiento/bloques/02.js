const informe = db.pedidos.find(recientes).sort({ fecha: -1 }).explain("executionStats")
const etapas = (plan) =>
  plan.inputStage ? `${plan.stage} < ${etapas(plan.inputStage)}` : plan.stage
const cifras = (informe) => {
  const { nReturned, totalKeysExamined, totalDocsExamined } = informe.executionStats
  return { nReturned, totalKeysExamined, totalDocsExamined }
}
informe.queryPlanner.winningPlan
cifras(informe)
