// Práctica 2: Promedio por categoría
//
// Calcula el precio medio de los productos de cada categoría y devuelve
// la categoría con el precio medio más alto.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 05-aggregation/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  // No hay que preparar nada: usas la colección `productos` de la tienda.
}

// La categoría con el precio medio más alto.
function categoria_mas_cara() {
  // TODO: implementa categoria_mas_cara.
  throw new Error("Falta por resolver: categoria_mas_cara");
}

preparar();

comprobar(typeof categoria_mas_cara() === "string", "Devuelve una categoría")
comprobar(categoria_mas_cara() === "Electrónica", "La categoría más cara es Electrónica")

print("Práctica superada: el promedio por grupo sale bien.")
