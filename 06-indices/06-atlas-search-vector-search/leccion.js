// Búsqueda de texto y búsqueda vectorial
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. MongoDB Search y sus índices ===

db.productos.createSearchIndex("lucene", {
  mappings: { dynamic: false, fields: {
    nombre: { type: "string", analyzer: "lucene.spanish" },
    descripcion: { type: "string", analyzer: "lucene.spanish" }
  } }
})
db.productos.getSearchIndexes().map((i) => [i.name, i.status])
// El índice se construye en segundo plano: espera a que esté listo
while (db.productos.getSearchIndexes().some((i) => i.status !== "READY")) sleep(500)

const buscar = (index, query, extra = {}) => db.productos.aggregate([
  { $search: { index, text: { query, path: ["nombre", "descripcion"], ...extra } } },
  { $limit: 5 },
  { $project: { _id: 0, nombre: 1, puntos: { $meta: "searchScore" } } }
]).toArray()
buscar("lucene", "café")
buscar("lucene", "cafe")

// === 2. Un analizador que quita las tildes ===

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
// El índice se construye en segundo plano: espera a que esté listo
while (db.productos.getSearchIndexes().some((i) => i.status !== "READY")) sleep(500)

buscar("tienda", "cafe")
db.productos.aggregate([
  { $search: { index: "tienda", text: { query: "cafe", path: "descripcion" },
      highlight: { path: "descripcion" } } },
  { $project: { _id: 0, nombre: 1, marcas: { $meta: "searchHighlights" } } }
])

// === 3. Errores de tecleo ===

buscar("tienda", "mochlia", { fuzzy: {} })
buscar("lucene", "cafe", { fuzzy: {} })

// === 4. Que el nombre pese más ===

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

// === 5. Autocompletar y contar por categoría ===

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

// === 6. Dos cosas que no dan error ===

buscar("no_existe", "mochila")
const termo = { _id: 900, nombre: "Termo Cafetera Ruta", categoria: "Accesorios",
  descripcion: "Para llevar café caliente en la mochila." }
db.productos.insertOne(termo); buscar("tienda", "cafetera")
sleep(3000)
buscar("tienda", "cafetera")
