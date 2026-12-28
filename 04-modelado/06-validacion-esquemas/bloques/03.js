try {
  db.productos.insertOne({ _id: 903, nombre: "Gorro", categoria: "Ropa",
    precio: -5, stock: 3 })
} catch (e) {
  printjson(e.errInfo.details)
}
