const ponderada = (query) => db.productos.aggregate([
  { $search: { index: "tienda", compound: { should: [
    { text: { query, path: "nombre", score: { boost: { value: 3 } } } },
    { text: { query, path: "descripcion" } }
  ] } } },
  { $limit: 3 },
  { $project: { _id: 0, nombre: 1, puntos: { $meta: "searchScore" } } }
])
buscar("tienda", "cantimplora")
ponderada("cantimplora")
