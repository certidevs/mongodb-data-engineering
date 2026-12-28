const pocas = { stock: { $lt: 10 } }
const campos = { nombre: 1, stock: 1 }
const agotandose = db.productos.find(pocas, campos).sort({ stock: 1 })
agotandose.forEach((p) => print(`${p.nombre}: quedan ${p.stock}`))
