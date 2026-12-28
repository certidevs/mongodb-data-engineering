db.pedidos.createIndex(
  { fecha: 1 },
  { name: "pendientes", partialFilterExpression: { estado: "Pendiente" } }
)
db.pedidos.validate().keysPerIndex
console.table(informe())
