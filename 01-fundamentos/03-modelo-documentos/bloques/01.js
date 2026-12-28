db.productos.findOne(
  { _id: 104 },
  { _id: 0, nombre: { $type: "$nombre" }, precio: { $type: "$precio" },
    stock: { $type: "$stock" }, tallas: { $type: "$tallas" },
    caracteristicas: { $type: "$caracteristicas" } }
)
db.pedidos.findOne(
  { _id: 56128 },
  { _id: 0, fecha: { $type: "$fecha" }, total: { $type: "$total" },
    cliente: { $type: "$cliente" }, lineas: { $type: "$lineas" } }
)
