db.productos.findOne(
  { nombre: "Mochila Peñalara 20 L" },
  { _id: 0, nombre: 1, caracteristicas: 1 }
)
