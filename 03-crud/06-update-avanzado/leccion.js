// Actualizaciones avanzadas y en bloque
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Leer, calcular y escribir pierde cambios ===

const leidoA = db.pedidos.findOne({ _id: 50001 }).total
const leidoB = db.pedidos.findOne({ _id: 50001 }).total
leidoA
db.pedidos.updateOne({ _id: 50001 }, { $set: { total: Decimal128("64.50") } })
db.pedidos.updateOne({ _id: 50001 }, { $set: { total: Decimal128("63.00") } })
db.pedidos.findOne({ _id: 50001 }, { total: 1 })
db.pedidos.updateOne(
  { _id: 50001, total: leidoB }, { $set: { total: Decimal128("63.00") } }
)

// === 2. Que calcule el servidor: una pipeline ===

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

// === 3. Recalcular todos los pedidos ===

db.pedidos.findOne({ _id: 50291 }, { total: 1 })
db.pedidos.updateMany({}, [{ $set: { total } }])
db.pedidos.findOne({ _id: 50291 }, { total: 1 })
const millonesima = Decimal128("0.000001")
const comercial = { $round: [{ $add: [suma, millonesima] }, 2] }
db.pedidos.updateMany({}, [{ $set: { total: comercial } }])
db.pedidos.updateMany({}, [{ $set: { total: comercial } }])

// === 4. El siguiente número de pedido ===

db.contadores.insertOne({ _id: "pedidos", valor: 56273 })
db.contadores.findOneAndUpdate({ _id: "pedidos" }, { $inc: { valor: 1 } })
db.contadores.findOneAndUpdate(
  { _id: "pedidos" }, { $inc: { valor: 1 } }, { returnDocument: "after" }
)

db.tareas.insertMany([
  { _id: 1, tipo: "enviar factura", estado: "pendiente",
    creada: ISODate("2025-12-31T09:00:00Z") },
  { _id: 2, tipo: "preparar paquete", estado: "pendiente",
    creada: ISODate("2025-12-31T08:00:00Z") }
])
db.tareas.updateOne(
  { estado: "pendiente" }, { $set: { estado: "en curso" } }, { sort: { creada: 1 } }
)
db.tareas.findOneAndUpdate(
  { estado: "pendiente" }, { $set: { estado: "en curso" } },
  { sort: { creada: 1 }, returnDocument: "after" }
)

// === 5. replaceOne cambia el documento entero ===

db.productos.replaceOne(
  { _id: 135 }, { nombre: "Mapa plegable Pirineos", precio: Decimal128("14.50") }
)
db.productos.findOne({ _id: 135 })

// === 6. Muchos cambios a la vez: bulkWrite ===

db.productos.bulkWrite([
  { insertOne: { document: { _id: 137, nombre: "Linterna Cima", categoria: "Electrónica",
      precio: Decimal128("19.90"), coste: Decimal128("9.10"), stock: 40 } } },
  { updateOne: { filter: { _id: 101 }, update: { $inc: { stock: 20 } } } },
  { updateMany: {
      filter: { categoria: "Ropa" }, update: { $set: { temporada: "invierno" } } } }
])
