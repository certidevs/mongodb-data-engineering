// Práctica 2: Filtrar pedidos por importe
//
// Recupera los pedidos de la tienda de Brújula cuyo total está entre 50
// y 100 euros, del mayor al menor, y devuelve sus identificadores.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 03-crud/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  // No hay que preparar nada: usas la colección `pedidos` de la tienda.
}

// Los `_id` de los pedidos con total entre 50 y 100, del mayor al menor.
function pedidos_entre() {
  return db.pedidos.find({ total: { $gte: Decimal128("50"), $lte: Decimal128("100") } })
    .sort({ total: -1 }).toArray().map((p) => p._id)
}

preparar();

const ids = pedidos_entre()
comprobar(ids.length > 0, "Deberían salir pedidos en ese rango")
comprobar(db.pedidos.findOne({ _id: ids[0] }).total >= Decimal128("50"), "El primero cumple el filtro")
comprobar(ids.every((id) => typeof id === "number"), "Son números de pedido")

print("Práctica superada: el filtro y el orden dan lo que pides.")
