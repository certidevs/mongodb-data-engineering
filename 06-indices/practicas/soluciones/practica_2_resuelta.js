// Práctica 2: Un índice compuesto en orden
//
// Crea un índice compuesto sobre `canal` y `fecha` de `pedidos`, en ese
// orden, y comprueba que la consulta por ambos campos lo usa.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 06-indices/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  try { db.pedidos.dropIndex("canal_1_fecha_-1") } catch (e) {}
}

// Crea el índice compuesto y devuelve su nombre.
function crear_indice() {
  return db.pedidos.createIndex({ canal: 1, fecha: -1 })
}
// True si el plan de buscar por canal y fecha usa un índice.
function usa_indice() {
  const plan = db.pedidos.find({ canal: "Web", fecha: { $gte: new Date("2024-01-01") } }).explain("executionStats")
  const etapa = plan.queryPlanner.winningPlan.inputStage ? plan.queryPlanner.winningPlan.inputStage.stage : plan.queryPlanner.winningPlan.stage
  return etapa === "IXSCAN"
}

preparar();

comprobar(crear_indice() === "canal_1_fecha_-1", "El compuesto se crea en orden")
comprobar(usa_indice(), "El plan usa el índice compuesto")

print("Práctica superada: el orden de los campos importa.")
