db.catalogo.updateMany({ caracteristicas: { $exists: true } }, [
  { $set: { atributos: { $objectToArray: "$caracteristicas" } } },
  { $unset: "caracteristicas" }
])
db.catalogo.createIndex({ "atributos.k": 1, "atributos.v": 1 })
db.catalogo.find({
  atributos: { $elemMatch: { k: "capacidad", v: "1 litro" } }
}).explain("executionStats").executionStats.totalDocsExamined
