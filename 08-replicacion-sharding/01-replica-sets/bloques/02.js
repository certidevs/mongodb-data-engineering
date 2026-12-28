db.pedidos.countDocuments({ _id: { $gte: 60000 } })
rs.status().members.map(({ name, stateStr, syncSourceHost }) =>
  ({ name, stateStr, syncSourceHost }))
