db.pedidos.createIndex({ estado: 1, fecha: 1 })

const diciembre = {
  estado: "Entregado",
  fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") }
}
const suma = {
  total: [{ $group: { _id: null, ventas: { $sum: "$total" } } }]
}

function leidos(pipeline) {
  const etapas = db.pedidos.explain("executionStats").aggregate(pipeline).stages
  return etapas.find(e => e.$cursor).$cursor.executionStats.totalDocsExamined
}

leidos([{ $match: diciembre }, { $facet: suma }])

leidos([{ $facet: {
  total: [{ $match: diciembre }, ...suma.total]
} }])
