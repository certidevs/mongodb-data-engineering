db.productos.createSearchIndex("lucene", {
  mappings: { dynamic: false, fields: {
    nombre: { type: "string", analyzer: "lucene.spanish" },
    descripcion: { type: "string", analyzer: "lucene.spanish" }
  } }
})
db.productos.getSearchIndexes().map((i) => [i.name, i.status])
