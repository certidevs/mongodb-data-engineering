// Introducción al aggregation pipeline de MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Buscar pedidos no es sumarlos ===

db.pedidos.find({ estado: "Entregado" }, { canal: 1, total: 1 }).limit(2)

// === 2. Filtra con $match y cuenta con $count ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $count: "pedidos" }
])

// === 3. Suma por canal con $group ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: { _id: "$canal", pedidos: { $sum: 1 }, importe: { $sum: "$total" } } }
])

// === 4. Ordena el informe y suma el total ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: { _id: "$canal", pedidos: { $sum: 1 }, importe: { $sum: "$total" } } },
  { $sort: { importe: -1 } }
])

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: { _id: null, pedidos: { $sum: 1 }, importe: { $sum: "$total" } } }
])

// === 5. Qué pasa si olvidas el filtro ===

db.pedidos.aggregate([
  { $group: { _id: "$canal", importe: { $sum: "$total" } } },
  { $sort: { importe: -1 } }
])

db.pedidos.aggregate([
  { $group: { _id: "$estado", pedidos: { $sum: 1 }, importe: { $sum: "$total" } } },
  { $sort: { importe: -1 } }
])
