// Práctica 2: Escribir con majority
//
// Guarda un documento pidiendo que lo confirmen la mayoría de los nodos
// y comprueba que quedó guardado.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 08-replicacion-sharding/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_majority.drop()
}

// Guarda el documento con writeConcern majority.
function guardar_mayoria() {
  // TODO: implementa guardar_mayoria.
  throw new Error("Falta por resolver: guardar_mayoria");
}
// Cuántos documentos hay en la colección.
function hay_documento() {
  // TODO: implementa hay_documento.
  throw new Error("Falta por resolver: hay_documento");
}

preparar();

guardar_mayoria()
comprobar(hay_documento() === 1, "El documento confirmado está guardado")

print("Práctica superada: majority confirma la escritura.")
