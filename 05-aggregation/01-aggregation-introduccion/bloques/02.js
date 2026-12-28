db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $count: "pedidos" }
])
