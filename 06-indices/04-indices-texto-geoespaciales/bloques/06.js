db.productos.dropIndex("nombre_text_descripcion_text").ok
const opciones = { default_language: "spanish", weights: { nombre: 10 } }
db.productos.createIndex({ nombre: "text", descripcion: "text" }, opciones)
buscar("mochila").limit(5)
