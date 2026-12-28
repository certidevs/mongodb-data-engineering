// Práctica 2: Guardar sin duplicar
//
// En producción, guardar el mismo documento dos veces no debe fallar el
// programa: devuelve `nuevo` la primera vez y `ya estaba` la segunda.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 09-seguridad-produccion/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_registro.drop()
}

// Guarda el registro con `_id` 42. Devuelve "nuevo" o "ya estaba".
function guardar_registro() {
  try {
    db.practicas_registro.insertOne({ _id: 42, evento: "alta" })
    return "nuevo"
  } catch (e) {
    if (e.code === 11000) return "ya estaba"
    throw e
  }
}

preparar();

comprobar(guardar_registro() === "nuevo", "La primera vez se guarda")
comprobar(guardar_registro() === "ya estaba", "La segunda vez no duplica")
comprobar(db.practicas_registro.countDocuments() === 1, "Queda un solo registro")

print("Práctica superada: guardar dos veces es seguro.")
