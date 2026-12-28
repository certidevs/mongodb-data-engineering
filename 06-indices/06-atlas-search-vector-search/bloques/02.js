const buscar = (index, query, extra = {}) => db.productos.aggregate([
  { $search: { index, text: { query, path: ["nombre", "descripcion"], ...extra } } },
  { $limit: 5 },
  { $project: { _id: 0, nombre: 1, puntos: { $meta: "searchScore" } } }
]).toArray()
buscar("lucene", "café")
buscar("lucene", "cafe")
