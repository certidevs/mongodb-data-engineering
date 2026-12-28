// Etapa $group y acumuladores en el aggregation pipeline
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Un documento por cliente ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: {
      _id: "$cliente._id",
      nombre: { $first: "$cliente.nombre" },
      pedidos: { $count: {} },
      gasto: { $sum: "$total" },
      pedido_menor: { $min: "$total" },
      pedido_mayor: { $max: "$total" }
  } },
  { $sort: { gasto: -1, _id: 1 } },
  { $limit: 2 }
])

// === 2. Media por cliente y por pedido ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: { _id: "$cliente._id", gasto: { $sum: "$total" } } },
  { $group: {
      _id: null,
      clientes: { $count: {} },
      media_por_cliente: { $avg: "$gasto" },
      total: { $sum: "$gasto" }
  } },
  { $set: { media_por_cliente: { $round: ["$media_por_cliente", 2] } } }
])

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: {
      _id: "$cliente._id",
      pedidos: { $count: {} },
      ticket_medio: { $avg: "$total" }
  } },
  { $match: { pedidos: { $gte: 3 } } },
  { $sort: { ticket_medio: -1, _id: 1 } },
  { $limit: 1 },
  { $set: { ticket_medio: { $round: ["$ticket_medio", 2] } } }
])

// === 3. Varias claves a la vez ===

db.pedidos.aggregate([
  { $group: {
      _id: { canal: "$canal", estado: "$estado" },
      pedidos: { $sum: 1 },
      importe: { $sum: "$total" }
  } },
  { $sort: { importe: -1 } },
  { $limit: 4 }
])

// === 4. Listas con $push y $addToSet ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $sort: { fecha: 1 } },
  { $group: {
      _id: "$cliente._id",
      canales: { $push: "$canal" },
      canales_distintos: { $addToSet: "$canal" }
  } },
  { $match: { canales: { $size: 3 } } },
  { $sort: { _id: 1 } },
  { $limit: 2 }
])

// === 5. Qué entra en el grupo null ===

db.clientes.aggregate([
  { $group: { _id: "$email", clientes: { $count: {} } } },
  { $match: { _id: null } }
])

db.clientes.aggregate([
  { $group: { _id: { $type: "$email" }, clientes: { $count: {} } } },
  { $sort: { clientes: -1 } }
])
