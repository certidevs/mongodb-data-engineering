coste(db.pedidos.find({ estado: "Entregado" }))
coste(db.pedidos.find({ estado: "Entregado" }).hint({ $natural: 1 }))
