const claves = new Set()
db.productos.find().forEach((p) =>
  Object.keys(p.caracteristicas).forEach((k) => claves.add(k)))
claves.size
db.catalogo.find({
  "caracteristicas.capacidad": "1 litro"
}).explain("executionStats").executionStats.totalDocsExamined
