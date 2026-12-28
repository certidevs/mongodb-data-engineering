db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: { path: "$lineas", includeArrayIndex: "posicion" } },
  { $project: {
      total: 1,
      posicion: 1,
      producto: "$lineas.nombre",
      importe_linea: { $round: [{ $multiply: ["$lineas.precio", "$lineas.unidades",
        { $subtract: [1, { $toDecimal: "$lineas.descuento" }] }] }, 2] }
  } }
])
