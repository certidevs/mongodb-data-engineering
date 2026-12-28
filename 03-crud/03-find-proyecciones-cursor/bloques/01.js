const calzado = { categoria: "Calzado" }
db.productos.find(calzado, { nombre: 1, precio: 1, _id: 0 }).limit(3)
db.productos.find(calzado, { nombre: 1, stock: 0 })
