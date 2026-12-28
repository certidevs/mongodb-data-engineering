// Práctica 1: Dejar la base como al principio
//
// Escribe una función que borre la colección `practicas_notas` y la deje
// con dos notas fijas, para empezar siempre igual.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 02-instalacion-entorno/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_notas.drop()
  db.practicas_notas.insertMany([
    { _id: 1, texto: "Primera nota" },
    { _id: 2, texto: "Segunda nota" }
  ])
}

// Borra la colección y vuelve a poner las dos notas fijas.
function reiniciar() {
  db.practicas_notas.drop()
  db.practicas_notas.insertMany([
    { _id: 1, texto: "Primera nota" },
    { _id: 2, texto: "Segunda nota" }
  ])
}
// Cuántas notas hay ahora mismo.
function hay_notas() {
  return db.practicas_notas.countDocuments()
}

preparar();

db.practicas_notas.insertOne({ _id: 3, texto: "Nota extra" })
reiniciar()
comprobar(hay_notas() === 2, "Tras reiniciar deberían quedar dos notas")
comprobar(db.practicas_notas.findOne({ _id: 3 }) === null, "La nota extra ya no está")

print("Práctica superada: la base vuelve al punto de partida.")
