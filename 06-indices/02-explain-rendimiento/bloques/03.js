db.pedidos.createIndex({ fecha: 1 })
const conIndice = db.pedidos.find(recientes).sort({ fecha: -1 }).explain("executionStats")
conIndice.queryPlanner.winningPlan
cifras(conIndice)
