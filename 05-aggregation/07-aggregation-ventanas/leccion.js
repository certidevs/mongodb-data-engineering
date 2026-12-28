// Funciones de ventana
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Acumulados y medias con $setWindowFields ===

db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2025-01-01"), $lt: ISODate("2026-01-01") }
  } },
  { $group: {
      _id: { canal: "$canal", mes: { $dateTrunc: { date: "$fecha", unit: "month" } } },
      ventas: { $sum: "$total" }
  } },
  { $setWindowFields: {
      partitionBy: "$_id.canal",
      sortBy: { "_id.mes": 1 },
      output: {
        acumulado: { $sum: "$ventas", window: { documents: ["unbounded", "current"] } },
        media_3_meses: { $avg: "$ventas", window: { documents: [-2, 0] } },
        mes_anterior: { $shift: { output: "$ventas", by: -1 } }
      }
  } },
  { $match: { "_id.canal": "Web", "_id.mes": { $gte: ISODate("2025-10-01") } } },
  { $sort: { "_id.mes": 1 } },
  { $project: {
      _id: 0,
      mes: { $dateToString: { date: "$_id.mes", format: "%Y-%m" } },
      ventas: "$ventas",
      acumulado: "$acumulado",
      media_3_meses: { $round: ["$media_3_meses", 2] },
      diferencia: { $subtract: ["$ventas", "$mes_anterior"] }
  } }
])

// === 2. Puestos por categoría con $rank ===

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

// === 3. Media, mediana y percentiles ===

db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2025-01-01"), $lt: ISODate("2026-01-01") }
  } },
  { $group: {
      _id: null,
      pedidos: { $count: {} },
      media: { $avg: "$total" },
      mediana: { $median: { input: "$total", method: "approximate" } },
      p90: { $percentile: { input: "$total", p: [0.9], method: "approximate" } }
  } },
  { $set: { media: { $round: ["$media", 2] }, mediana: { $round: ["$mediana", 2] } } }
])

// === 4. El orden es obligatorio ===

// Da error a propósito: '$shift' requires a sortBy
db.pedidos.aggregate([
  { $setWindowFields: {
      output: { anterior: { $shift: { output: "$total", by: -1 } } }
  } }
])
