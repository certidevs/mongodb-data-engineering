// MongoDB Compass como cliente visual
// Lo que escribes en Compass en esta lección. La agregación también vale en la consola, dentro de db.pedidos.aggregate().

// === 1. Filtrar pedidos ===

// Para la barra de consultas de Compass, no para la consola:
// Filter
// { estado: "Devuelto", canal: "Web", total: { $gte: 300 } }
// Project
// { _id: 0, fecha: 1, "cliente.ciudad": 1, total: 1 }
// Sort
// { total: -1 }
// Limit
// 3

// === 2. Construir una agregación por etapas ===

[
  { $match: { estado: "Entregado" } },
  { $group: { _id: "$cliente.ciudad", ventas: { $sum: "$total" } } },
  { $sort: { ventas: -1 } },
  { $limit: 5 }
]
