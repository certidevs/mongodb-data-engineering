// Práctica 1: Escribir y leer en el nodo principal
//
// Comprueba que el servidor de un solo nodo actúa como principal y que
// puedes escribir y leer en él.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 08-replicacion-sharding/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_replica.drop()
}

// True si este nodo es el principal del replica set.
function es_principal() {
  // TODO: implementa es_principal.
  throw new Error("Falta por resolver: es_principal");
}
// Guarda un documento y devuelve el texto que has leído.
function guardar_y_leer() {
  // TODO: implementa guardar_y_leer.
  throw new Error("Falta por resolver: guardar_y_leer");
}

preparar();

comprobar(es_principal(), "El nodo es el principal")
comprobar(guardar_y_leer() === "Primer documento", "Se escribe y se lee")

print("Práctica superada: el replica set de un nodo escribe y lee.")
