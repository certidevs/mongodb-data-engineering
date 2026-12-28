db.pedidos.updateOne({ _id: 50001 }, { $set: { total: Decimal128("60.00") } })

const resto = { $subtract: [1, "$$l.descuento"] }
const importe = { $multiply: ["$$l.unidades", "$$l.precio", resto] }
const porLinea = { $map: { input: "$lineas", as: "l", in: importe } }
const suma = { $sum: porLinea }
const total = { $round: [suma, 2] }

const nueva = {
  producto_id: 133, nombre: "Cantimplora térmica Ésera", unidades: 1,
  precio: Decimal128("29.90"), descuento: 0
}
const juntar = { $concatArrays: ["$lineas", [nueva]] }
const etapas = [{ $set: { lineas: juntar } }, { $set: { total } }]
db.pedidos.updateOne({ _id: 50001 }, etapas)
db.pedidos.findOne({ _id: 50001 }, { _id: 0, total: 1 })
