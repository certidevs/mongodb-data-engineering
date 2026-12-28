const tienda = db.getSiblingDB("brujula")
tienda.productos
  .find({ stock: { $lt: 10 } }, { nombre: 1, stock: 1 })
  .sort({ stock: 1 })
  .forEach((p) => print(`${p.nombre}: quedan ${p.stock}`))
