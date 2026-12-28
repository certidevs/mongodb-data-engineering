db.ventas_mensuales_reemplazadas.insertOne({ _id: "nota", texto: "esto desaparece" })

db.pedidos.aggregate([...ventasPorMes, { $out: "ventas_mensuales_reemplazadas" }])

db.ventas_mensuales_reemplazadas.countDocuments()

db.ventas_mensuales_reemplazadas.findOne({ _id: "nota" })
