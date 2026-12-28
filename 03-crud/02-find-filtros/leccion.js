// Consultas con find y operadores de filtro
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Filtrar por un valor ===

db.clientes.countDocuments()
db.clientes.countDocuments({ captacion: "Boletín" })
db.clientes.countDocuments({ "direccion.ciudad": "Madrid" })
db.clientes.countDocuments({ captacion: "Boletín", "direccion.ciudad": "Madrid" })

// === 2. Clientes sin correo ===

db.clientes.countDocuments({ email: { $exists: false } })
db.clientes.countDocuments({ email: null })
db.clientes.countDocuments({ email: { $type: "null" } })
db.clientes.find({ email: null }, { nombre: 1, email: 1 }).limit(4)

// === 3. Comparar precios ===

db.productos.countDocuments({ precio: { $gt: 100 } })
const rango = { precio: { $gte: 50, $lte: 100 } }
db.productos.find(rango, { _id: 0, nombre: 1, precio: 1 })

// === 4. Varias opciones: $in y $or ===

db.pedidos.countDocuments({ canal: { $in: ["Web", "App"] } })
db.productos.find(
  { $or: [{ precio: { $lt: 20 } }, { stock: { $lt: 5 } }] },
  { _id: 0, nombre: 1, precio: 1, stock: 1 }
)

// === 5. Buscar por el principio de un texto ===

db.productos.find({ nombre: /^Botas/ }, { _id: 0, nombre: 1 })
db.productos.countDocuments({ nombre: /^botas/ })
db.productos.countDocuments({ nombre: /^botas/i })

// === 6. Un texto no es un número ===

db.productos.countDocuments({ precio: { $gt: "100" } })
db.pedidos.findOne({ _id: "56001" })
db.pedidos.findOne({ _id: 56001 }, { canal: 1 })

// === 7. Comparar dos campos con $expr ===

db.productos.find(
  { $expr: { $lt: [
    { $subtract: ["$precio", "$coste"] },
    { $multiply: ["$precio", Decimal128("0.4")] }
  ] } },
  { _id: 0, nombre: 1, precio: 1, coste: 1 }
)
