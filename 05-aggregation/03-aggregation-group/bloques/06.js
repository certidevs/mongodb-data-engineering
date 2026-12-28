db.clientes.aggregate([
  { $group: { _id: "$email", clientes: { $count: {} } } },
  { $match: { _id: null } }
])

db.clientes.aggregate([
  { $group: { _id: { $type: "$email" }, clientes: { $count: {} } } },
  { $sort: { clientes: -1 } }
])
