// Práctica 1: Acelerar la búsqueda por canal
//
// Crea un índice sobre el campo `canal` de `pedidos` y comprueba que el
// plan de la consulta pasa a usarlo.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 06-indices/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  try { db.pedidos.dropIndex("canal_1") } catch (e) {}
}

// Crea el índice sobre `canal` y devuelve su nombre.
function crear_indice() {
  return db.pedidos.createIndex({ canal: 1 })
}
// True si el plan de buscar por canal usa un índice.
function usa_indice() {
  const plan = db.pedidos.find({ canal: "Web" }).explain("executionStats")
  return plan.queryPlanner.winningPlan.inputStage.stage === "IXSCAN" || plan.queryPlanner.winningPlan.stage === "IXSCAN"
}

preparar();

comprobar(crear_indice() === "canal_1", "El índice se crea con su nombre")
comprobar(usa_indice(), "El plan usa IXSCAN")
comprobar(db.pedidos.find({ canal: "Web" }).count() > 0, "Y la consulta sigue devolviendo pedidos")

print("Práctica superada: el índice acelera la consulta.")
