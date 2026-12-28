db.productos.createIndex(
  { nombre: "text", descripcion: "text" },
  { default_language: "spanish" }
)
