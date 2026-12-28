const cubierta = db.pedidos.find(recientes, { _id: 0, fecha: 1 }).explain("executionStats")
etapas(cubierta.queryPlanner.winningPlan)
cifras(cubierta)
