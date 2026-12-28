// Etapas básicas del aggregation pipeline
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Filtrar con $match ===

db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      canal: { $in: ["Web", "App"] },
      fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") }
  } },
  { $count: "pedidos" }
])

// === 2. Elegir y calcular campos con $project ===

db.pedidos.aggregate([
  { $match: { _id: 54873 } },
  { $project: {
      _id: 0,
      importe: "$total",
      articulos: { $sum: "$lineas.unidades" },
      grande: { $gte: ["$total", 200] },
      dia: { $dayOfMonth: "$fecha" }
  } }
])

// === 3. Un campo descartado no vuelve ===

db.pedidos.aggregate([
  { $match: { _id: 54873 } },
  { $project: { _id: 0, canal: 1 } },
  { $set: { doble: { $multiply: ["$total", 2] }, grande: { $gte: ["$total", 200] } } }
])

db.pedidos.aggregate([
  { $match: { _id: 54873 } },
  { $set: { doble: { $multiply: ["$total", 2] }, grande: { $gte: ["$total", 200] } } },
  { $project: { _id: 0, canal: 1, doble: 1, grande: 1 } }
])

// === 4. Ordenar y paginar con $sort, $skip y $limit ===

const pagina = 2
const porPagina = 3

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $sort: { fecha: -1, _id: 1 } },
  { $skip: (pagina - 1) * porPagina },
  { $limit: porPagina },
  { $project: { fecha: 1, canal: 1, total: 1 } }
])

// === 5. Todo junto ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado", canal: "Web" } },
  { $sort: { total: -1, _id: 1 } },
  { $skip: 3 },
  { $limit: 3 },
  { $project: { total: 1, articulos: { $sum: "$lineas.unidades" } } }
])
