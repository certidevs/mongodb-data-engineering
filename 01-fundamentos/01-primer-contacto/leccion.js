// Tu primera base de datos en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Tres órdenes y dentro ===

show collections
db.productos.findOne({ nombre: "Botas Aneto" })

// === 2. Dos productos, características distintas ===

db.productos.findOne(
  { nombre: "Mochila Peñalara 20 L" },
  { _id: 0, nombre: 1, caracteristicas: 1 }
)

// === 3. Una consulta que ya sirve ===

db.productos.find({ precio: { $lt: 50 } }, { _id: 0, nombre: 1, precio: 1 })
db.productos.countDocuments({ precio: { $lt: 50 } })

// === 4. Un pedido entero en una sola lectura ===

db.pedidos.findOne({ _id: 56128 })
