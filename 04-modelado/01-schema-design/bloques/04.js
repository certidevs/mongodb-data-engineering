const leidos = (c) => c.explain("executionStats").executionStats.totalDocsExamined
print(leidos(db.resenas.find({ producto_id: 101 })),
  leidos(db.productos.find({ categoria: "Calzado" })))
db.resenas.createIndex({ producto_id: 1 })
db.productos.createIndex({ categoria: 1 })
print(leidos(db.resenas.find({ producto_id: 101 })),
  leidos(db.productos.find({ categoria: "Calzado" })))
