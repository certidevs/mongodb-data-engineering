db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: "$lineas" },
  { $group: {
      _id: "$_id",
      apariciones: { $sum: 1 },
      total_repetido: { $sum: "$total" },
      importe_lineas: { $sum: { $multiply: ["$lineas.precio", "$lineas.unidades",
        { $subtract: [1, { $toDecimal: "$lineas.descuento" }] }] } }
  } },
  { $set: { importe_lineas: { $round: ["$importe_lineas", 2] } } }
])
