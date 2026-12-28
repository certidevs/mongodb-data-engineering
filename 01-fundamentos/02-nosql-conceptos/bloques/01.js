db.pedidos.findOne(
  { _id: 56128 },
  { _id: 0, canal: 1, "lineas.nombre": 1, "lineas.unidades": 1, "lineas.precio": 1 }
)
