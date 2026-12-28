// Etapas avanzadas del aggregation pipeline
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Una entrada, tres ramas ===

const panel = db.pedidos.aggregate([
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2025-12-01"), $lt: ISODate("2026-01-01") }
  } },
  { $set: { articulos: { $sum: "$lineas.unidades" } } },
  { $facet: {
      totales: [
        { $group: {
            _id: null,
            pedidos: { $count: {} },
            ventas: { $sum: "$total" },
            ticket_medio: { $avg: "$total" },
            articulos_por_pedido: { $avg: "$articulos" },
            de_200_o_mas: { $sum: { $cond: [{ $gte: ["$total", 200] }, 1, 0] } }
        } },
        { $set: {
            ticket_medio: { $round: ["$ticket_medio", 2] },
            articulos_por_pedido: { $round: ["$articulos_por_pedido", 2] }
        } }
      ],
      tramos: [
        { $bucket: {
            groupBy: "$total",
            boundaries: [0, 50, 100, 250, 500, 1000],
            default: "1000 o más",
            output: { pedidos: { $count: {} }, ventas: { $sum: "$total" } }
        } }
      ],
      lideres: [
        { $unwind: "$lineas" },
        { $group: {
            _id: "$lineas.producto_id",
            nombre: { $first: "$lineas.nombre" },
            ventas: { $sum: { $multiply: ["$lineas.precio", "$lineas.unidades",
              { $subtract: [1, { $toDecimal: "$lineas.descuento" }] }] } }
        } },
        { $lookup: { from: "productos", localField: "_id",
            foreignField: "_id", as: "producto" } },
        { $unwind: "$producto" },
        { $group: {
            _id: "$producto.categoria",
            top: { $topN: {
              n: 3,
              sortBy: { ventas: -1, _id: 1 },
              output: { producto: "$nombre", ventas: { $round: ["$ventas", 2] } }
            } }
        } },
        { $sort: { _id: 1 } }
      ]
  } },
  { $set: { totales: { $first: "$totales" } } }
]).toArray()[0]

panel.totales
panel.tramos

// === 2. Los líderes de cada categoría ===

panel.lideres

// === 3. El filtro va antes de $facet ===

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

db.pedidos.dropIndex({ estado: 1, fecha: 1 }).ok

// === 4. Cambiar la raíz ===

db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: "$lineas" },
  { $replaceRoot: { newRoot: "$lineas" } }
])

// === 5. Cuando una etapa no cabe en memoria ===

// Da error a propósito: Sort exceeded memory limit
const enorme = [
  { $set: { copia: { $range: [0, 40] } } },
  { $unwind: "$copia" },
  { $sort: { copia: 1, total: 1 } },
  { $skip: 250919 }
]

db.pedidos.aggregate(enorme, { allowDiskUse: false }).itcount()

db.pedidos.aggregate(enorme).itcount()

db.pedidos.explain("executionStats").aggregate(enorme).stages.find(e => e.$sort).usedDisk
