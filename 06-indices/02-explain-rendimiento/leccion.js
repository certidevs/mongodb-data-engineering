// explain() para analizar planes de ejecución en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. La consulta que se va a medir ===

const recientes = { fecha: { $gte: ISODate("2025-12-24") } }
db.pedidos.find(recientes).sort({ fecha: -1 })

// === 2. Tres niveles de detalle ===

const informe = db.pedidos.find(recientes).sort({ fecha: -1 }).explain("executionStats")
const etapas = (plan) =>
  plan.inputStage ? `${plan.stage} < ${etapas(plan.inputStage)}` : plan.stage
const cifras = (informe) => {
  const { nReturned, totalKeysExamined, totalDocsExamined } = informe.executionStats
  return { nReturned, totalKeysExamined, totalDocsExamined }
}
informe.queryPlanner.winningPlan
cifras(informe)

// === 3. La misma consulta con un índice ===

db.pedidos.createIndex({ fecha: 1 })
const conIndice = db.pedidos.find(recientes).sort({ fecha: -1 }).explain("executionStats")
conIndice.queryPlanner.winningPlan
cifras(conIndice)

// === 4. Un SORT que vuelve ===

const porImporte = db.pedidos.find(recientes).sort({ total: -1 }).explain("executionStats")
etapas(porImporte.queryPlanner.winningPlan)
cifras(porImporte)

// === 5. Una consulta que no lee documentos ===

const cubierta = db.pedidos.find(recientes, { _id: 0, fecha: 1 }).explain("executionStats")
etapas(cubierta.queryPlanner.winningPlan)
cifras(cubierta)

const conNombre = { _id: 0, fecha: 1, "cliente.nombre": 1 }
const sinCubrir = db.pedidos.find(recientes, conNombre).explain("executionStats")
etapas(sinCubrir.queryPlanner.winningPlan)
cifras(sinCubrir)

// === 6. El plan de una agregación ===

const ventas = db.pedidos.explain("executionStats").aggregate([
  { $match: { fecha: { $gte: ISODate("2025-12-24") } } },
  { $group: { _id: "$canal", total: { $sum: "$total" } } }
])
etapas(ventas.queryPlanner.winningPlan.queryPlan)
cifras(ventas)
