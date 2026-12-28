db.productos.find(
  { $expr: { $lt: [
    { $subtract: ["$precio", "$coste"] },
    { $multiply: ["$precio", Decimal128("0.4")] }
  ] } },
  { _id: 0, nombre: 1, precio: 1, coste: 1 }
)
