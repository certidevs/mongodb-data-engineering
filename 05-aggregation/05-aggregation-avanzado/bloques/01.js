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
