buscar("no_existe", "mochila")
const termo = { _id: 900, nombre: "Termo Cafetera Ruta", categoria: "Accesorios",
  descripcion: "Para llevar café caliente en la mochila." }
db.productos.insertOne(termo); buscar("tienda", "cafetera")
sleep(3000)
buscar("tienda", "cafetera")
