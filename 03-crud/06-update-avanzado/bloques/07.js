db.productos.bulkWrite([
  { insertOne: { document: { _id: 137, nombre: "Linterna Cima", categoria: "Electrónica",
      precio: Decimal128("19.90"), coste: Decimal128("9.10"), stock: 40 } } },
  { updateOne: { filter: { _id: 101 }, update: { $inc: { stock: 20 } } } },
  { updateMany: {
      filter: { categoria: "Ropa" }, update: { $set: { temporada: "invierno" } } } }
])
