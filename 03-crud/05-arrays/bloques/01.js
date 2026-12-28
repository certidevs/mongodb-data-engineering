db.pedidos.countDocuments({ "lineas.producto_id": 131, "lineas.unidades": 2 })
db.pedidos.findOne({ _id: 50146 }, { lineas: 1 })
