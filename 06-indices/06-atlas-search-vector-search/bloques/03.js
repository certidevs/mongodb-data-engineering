db.productos.createSearchIndex("tienda", {
  analyzers: [{
    name: "es_sin_tildes",
    tokenizer: { type: "standard" },
    tokenFilters: [
      { type: "lowercase" },
      { type: "icuFolding" },
      { type: "snowballStemming", stemmerName: "spanish" }
    ]
  }],
  mappings: { dynamic: false, fields: {
    nombre: [
      { type: "string", analyzer: "es_sin_tildes" },
      { type: "autocomplete", analyzer: "es_sin_tildes", minGrams: 2 }
    ],
    descripcion: { type: "string", analyzer: "es_sin_tildes" },
    categoria: { type: "token" }
  } }
})
