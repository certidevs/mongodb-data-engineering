buscar("tienda", "cafe")
db.productos.aggregate([
  { $search: { index: "tienda", text: { query: "cafe", path: "descripcion" },
      highlight: { path: "descripcion" } } },
  { $project: { _id: 0, nombre: 1, marcas: { $meta: "searchHighlights" } } }
])
