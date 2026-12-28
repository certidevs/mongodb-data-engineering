console.table(db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2025-01-01"), $lt: ISODate("2026-01-01") }
  } },
  { $unwind: "$lineas" },
  { $group: {
      _id: "$lineas.producto_id",
      producto: { $first: "$lineas.nombre" },
      ventas: { $sum: { $multiply: ["$lineas.precio", "$lineas.unidades",
        { $subtract: [1, { $toDecimal: "$lineas.descuento" }] }] } }
  } },
  { $lookup: { from: "productos", localField: "_id", foreignField: "_id", as: "info" } },
  { $unwind: "$info" },
  { $setWindowFields: {
      partitionBy: "$info.categoria",
      sortBy: { ventas: -1 },
      output: { puesto: { $rank: {} } }
  } },
  { $match: { puesto: { $lte: 2 } } },
  { $sort: { "info.categoria": 1, puesto: 1 } },
  { $project: {
      _id: 0,
      categoria: "$info.categoria",
      producto: "$producto",
      ventas: { $round: ["$ventas", 2] },
      puesto: "$puesto"
  } }
]).toArray())

db.aggregate([
  { $documents: [
      { producto: "A", ventas: 90 },
      { producto: "B", ventas: 90 },
      { producto: "C", ventas: 70 }
  ] },
  { $setWindowFields: {
      sortBy: { ventas: -1 },
      output: { rank: { $rank: {} }, dense: { $denseRank: {} } }
  } }
])
