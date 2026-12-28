const buscar = (texto) => db.productos.find(
  { $text: { $search: texto } },
  { _id: 0, nombre: 1, puntos: { $meta: "textScore" } }
).sort({ puntos: { $meta: "textScore" } })
buscar("mochila").limit(5)
