const porImporte = db.pedidos.find(recientes).sort({ total: -1 }).explain("executionStats")
etapas(porImporte.queryPlanner.winningPlan)
cifras(porImporte)
