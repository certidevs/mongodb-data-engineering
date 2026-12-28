// mongosh para explorar y automatizar MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Ver qué hay dentro ===

show dbs
show collections
db.pedidos.countDocuments()
db.productos.findOne({}, { nombre: 1, precio: 1, stock: 1 })

// === 2. Una base no existe hasta que escribes ===

use brujula_pruebas
show dbs
db.notas.insertOne({ texto: "Revisar el stock" })
show dbs

// === 3. El nombre mal escrito ===

use brujla
db.productos.insertOne({ nombre: "Frontal Alud", precio: Decimal128("24.90") })
db.productos.countDocuments()
use brujula
db.productos.countDocuments()

use brujla
db.getName()
db.dropDatabase()

// === 4. Variables y bucles en mongosh ===

const pocas = { stock: { $lt: 10 } }
const campos = { nombre: 1, stock: 1 }
const agotandose = db.productos.find(pocas, campos).sort({ stock: 1 })
agotandose.forEach((p) => print(`${p.nombre}: quedan ${p.stock}`))
