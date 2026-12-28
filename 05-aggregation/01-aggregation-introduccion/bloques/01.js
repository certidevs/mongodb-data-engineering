db.pedidos.find({ estado: "Entregado" }, { canal: 1, total: 1 }).limit(2)
