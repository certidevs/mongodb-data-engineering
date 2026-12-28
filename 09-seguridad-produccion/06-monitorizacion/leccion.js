// Monitorización de MongoDB en producción
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Una consulta lenta, en marcha ===

const op = db.currentOp({ appName: "informe", "command.aggregate": "pedidos" }).inprog[0]
({ opid: op.opid, segundos: op.secs_running, plan: op.planSummary })
db.killOp(op.opid).info
db.currentOp({ appName: "informe", "command.aggregate": "pedidos" }).inprog.length
