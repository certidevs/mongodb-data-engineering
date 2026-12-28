// Etapas $lookup y $unwind en el aggregation pipeline
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Una línea, un documento: $unwind ===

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

// === 2. El total del pedido se repite ===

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

// === 3. Traer la categoría con $lookup ===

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

// === 4. Cuando no hay pareja ===

db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: "$lineas" },
  { $limit: 1 },
  { $set: { "lineas.producto_id": -1 } },
  { $lookup: { from: "productos", localField: "lineas.producto_id",
      foreignField: "_id", as: "producto" } },
  { $unwind: "$producto" }
]).toArray()

db.pedidos.aggregate([
  { $match: { _id: 50001 } },
  { $unwind: "$lineas" },
  { $limit: 1 },
  { $set: { "lineas.producto_id": -1 } },
  { $lookup: { from: "productos", localField: "lineas.producto_id",
      foreignField: "_id", as: "producto" } },
  { $unwind: { path: "$producto", preserveNullAndEmptyArrays: true } },
  { $project: { categoria: { $ifNull: ["$producto.categoria", "sin coincidencia"] } } }
])

// === 5. Un índice para el cruce ===

const cruce = [
  { $lookup: {
      from: "pedidos",
      localField: "_id",
      foreignField: "cliente._id",
      pipeline: [{ $match: { estado: "Entregado" } }],
      as: "pedidos"
  } },
  { $project: { _id: 0, nombre: 1, entregados: { $size: "$pedidos" } } },
  { $sort: { entregados: -1, nombre: 1 } },
  { $limit: 3 }
]
db.clientes.aggregate(cruce)

function medir() {
  const union = db.clientes.explain("executionStats").aggregate(cruce).stages.find(
  e => e.$lookup)
  const tiempos = []
  for (let i = 0; i < 5; i++) {
    const inicio = Date.now()
    db.clientes.aggregate(cruce).toArray()
    tiempos.push(Date.now() - inicio)
  }
  return {
    documentos: Number(union.totalDocsExamined),
    recorridos: Number(union.collectionScans),
    ms: Math.min(...tiempos)
  }
}

medir()

db.pedidos.createIndex({ "cliente._id": 1 })

medir()

db.pedidos.dropIndex({ "cliente._id": 1 }).ok
