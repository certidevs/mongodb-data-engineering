// Consultar y actualizar arrays
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Dos condiciones sueltas no miran la misma línea ===

db.pedidos.countDocuments({ "lineas.producto_id": 131, "lineas.unidades": 2 })
db.pedidos.findOne({ _id: 50146 }, { lineas: 1 })

// === 2. $elemMatch: las dos condiciones en el mismo elemento ===

const dos = { producto_id: 131, unidades: 2 }
db.pedidos.countDocuments({ lineas: { $elemMatch: dos } })
const dosOMas = { producto_id: 131, unidades: { $gte: 2 } }
db.pedidos.countDocuments({ lineas: { $elemMatch: dosOMas } })

// === 3. Buscar en una lista de tallas ===

db.productos.countDocuments({ tallas: "42" })
db.productos.countDocuments({ tallas: { $all: ["36", "46"] } })
db.productos.countDocuments({ tallas: { $size: 5 } })
const cinco = { tallas: { $size: 5 } }
db.productos.find(cinco, { _id: 0, nombre: 1, tallas: 1 }).limit(2)

// === 4. Cambiar una línea concreta ===

db.pedidos.updateOne(
  { _id: 50105, "lineas.producto_id": 131 },
  { $set: { "lineas.$.unidades": 1 } }
)
db.pedidos.updateOne(
  { _id: 50105 },
  { $set: { "lineas.$[l].descuento": 0.1 } },
  { arrayFilters: [{ "l.descuento": 0 }] }
)
db.pedidos.findOne({ _id: 50105 }, { _id: 0, lineas: 1 })

// === 5. Añadir y quitar: $push, $addToSet y $pull ===

db.productos.updateOne({ _id: 101 }, { $push: { tallas: "47" } })
db.productos.updateOne({ _id: 101 }, { $addToSet: { tallas: "47" } })
db.productos.updateOne({ _id: 101 }, { $pull: { tallas: "36" } })
db.productos.findOne({ _id: 101 }, { _id: 0, tallas: 1 })

// === 6. Guardar solo los cinco últimos productos vistos ===

const visto = (p, f) => ({ producto_id: p, fecha: new Date(f) })
db.clientes.updateOne({ _id: 24 }, { $push: { vistos: {
  $each: [visto(101, "2025-12-01"), visto(131, "2025-12-02"), visto(116, "2025-12-03")],
  $sort: { fecha: -1 }, $slice: 5
} } })
db.clientes.updateOne({ _id: 24 }, { $push: { vistos: {
  $each: [visto(133, "2025-12-10"), visto(127, "2025-12-11"), visto(107, "2025-12-12")],
  $sort: { fecha: -1 }, $slice: 5
} } })
db.clientes.findOne({ _id: 24 }, { _id: 0, vistos: 1 })

// === 7. Tu turno ===

db.productos.updateOne({ _id: 101 }, { $push: { tallas: { $each: ["47"], $slice: -11 } } })
db.productos.findOne({ _id: 101 }, { tallas: 1 })

db.pedidos.updateOne(
  { _id: 50021 },
  { $set: { "lineas.$[l].descuento": 0.2 } },
  { arrayFilters: [{ "l.producto_id": 131 }] }
)
db.pedidos.findOne({ _id: 50021 }, { lineas: 1 })
