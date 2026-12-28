// Práctica 2: Contar lo que hay cargado
//
// Comprueba los recuentos de la tienda de Brújula: productos, clientes,
// pedidos y reseñas. Necesitas los datos cargados con `cargar.js`.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 02-instalacion-entorno/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  // No hay que preparar nada: usas las colecciones de la tienda.
}

// Cuántos documentos tiene la colección que se pide por nombre.
function contar(nombre) {
  // TODO: implementa contar.
  throw new Error("Falta por resolver: contar");
}

preparar();

comprobar(contar("productos") === 36, "Deberían ser 36 productos")
comprobar(contar("clientes") === 1200, "Deberían ser 1200 clientes")
comprobar(contar("pedidos") === 6273, "Deberían ser 6273 pedidos")
comprobar(contar("resenas") === 71, "Deberían ser 71 reseñas")

print("Práctica superada: la carga está completa.")
