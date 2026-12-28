db.productos.aggregate([
  { $search: { index: "tienda", autocomplete: { query: "moch", path: "nombre" } } },
  { $project: { _id: 0, nombre: 1 } }
])
db.productos.aggregate([
  { $searchMeta: { index: "tienda", facet: {
    operator: { text: { query: "montaña", path: ["nombre", "descripcion"] } },
    facets: { categorias: { type: "string", path: "categoria" } }
  } } }
])
