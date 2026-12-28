db.pedidos.aggregate([
  ...ventas105,
  { $densify: {
      field: "mes",
      range: {
        step: 1, unit: "month",
        bounds: [ISODate("2024-01-01"), ISODate("2024-07-01")]
      }
  } },
  { $fill: { output: { unidades: { value: 0 } } } },
  { $sort: { mes: 1 } },
  { $project: {
      mes: { $dateToString: { date: "$mes", format: "%Y-%m" } },
      unidades: "$unidades"
  } }
])
