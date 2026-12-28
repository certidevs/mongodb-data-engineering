db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $unwind: "$lineas" },
  { $lookup: {
      from: "productos",
      localField: "lineas.producto_id",
      foreignField: "_id",
      pipeline: [{ $project: { categoria: 1 } }],
      as: "producto"
  } },
  { $unwind: "$producto" },
  { $group: {
      _id: "$producto.categoria",
      unidades: { $sum: "$lineas.unidades" },
      importe: { $sum: { $multiply: ["$lineas.precio", "$lineas.unidades",
        { $subtract: [1, { $toDecimal: "$lineas.descuento" }] }] } }
  } },
  { $set: { importe: { $round: ["$importe", 2] } } },
  { $sort: { importe: -1 } }
])
