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
  db.practicas_majority.insertOne(
    { _id: 1, texto: "Confirmado por la mayoría" },
    { writeConcern: { w: "majority" } }
  )
}
// Cuántos documentos hay en la colección.
function hay_documento() {
  return db.practicas_majority.countDocuments()
}

preparar();

guardar_mayoria()
comprobar(hay_documento() === 1, "El documento confirmado está guardado")

print("Práctica superada: majority confirma la escritura.")
