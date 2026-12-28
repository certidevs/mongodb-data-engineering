const conNombre = { _id: 0, fecha: 1, "cliente.nombre": 1 }
const sinCubrir = db.pedidos.find(recientes, conNombre).explain("executionStats")
etapas(sinCubrir.queryPlanner.winningPlan)
cifras(sinCubrir)
