// Práctica 1: Tu primera colección
//
// Crea la colección `practicas_almacen` con tres documentos de productos
// y lee uno de ellos por su nombre.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 01-fundamentos/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_almacen.drop()
  db.practicas_almacen.insertMany([
    { _id: 1, nombre: "Casco Veleta", precio: Decimal128("54.90"), stock: 12 },
    { _id: 2, nombre: "Gorro Posets", precio: Decimal128("19.95"), stock: 40 },
    { _id: 3, nombre: "Guantes Aneto", precio: Decimal128("24.50"), stock: 7 }
  ])
}

// El precio del Casco Veleta, como texto.
function precio_de() {
  // TODO: implementa precio_de.
  throw new Error("Falta por resolver: precio_de");
}
// Cuántos productos hay en la colección.
function hay_productos() {
  // TODO: implementa hay_productos.
  throw new Error("Falta por resolver: hay_productos");
}

preparar();

comprobar(precio_de() === "54.90", "El casco cuesta 54.90")
comprobar(hay_productos() === 3, "Deberían ser tres productos")

print("Práctica superada: la colección está y se lee.")
