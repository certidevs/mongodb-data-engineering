// Práctica 1: Ventas por canal
//
// Agrupa los pedidos de Brújula por canal y devuelve los canales ordenados
// de mayor a menor número de pedidos.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 05-aggregation/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  // No hay que preparar nada: usas la colección `pedidos` de la tienda.
}

// Los canales, del que más pedidos tiene al que menos.
function canales_ordenados() {
  return db.pedidos.aggregate([
    { $group: { _id: "$canal", pedidos: { $sum: 1 } } },
    { $sort: { pedidos: -1 } }
  ]).toArray().map((fila) => fila._id)
}

preparar();

const canales = canales_ordenados()
comprobar(canales.length > 1, "Deberían salir varios canales")
comprobar(canales[0] === "Web", "El canal con más pedidos es Web")

print("Práctica superada: el agrupado ordena como pides.")
