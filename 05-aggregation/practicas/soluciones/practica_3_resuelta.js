// Práctica 3: Desarmar las líneas
//
// Desarma las líneas de los pedidos de Brújula y cuenta cuántas unidades
// se han vendido de cada producto. Devuelve el producto más vendido.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 05-aggregation/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_3.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_3_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  // No hay que preparar nada: usas la colección `pedidos` de la tienda.
}

// El `producto_id` con más unidades vendidas.
function producto_mas_vendido() {
  const filas = db.pedidos.aggregate([
    { $unwind: "$lineas" },
    { $group: { _id: "$lineas.producto_id", unidades: { $sum: "$lineas.unidades" } } },
    { $sort: { unidades: -1 } },
    { $limit: 1 }
  ]).toArray()
  return filas[0]._id
}

preparar();

comprobar(typeof producto_mas_vendido() === "number", "Devuelve un identificador de producto")
comprobar(producto_mas_vendido() === 135, "El producto más vendido es el 135")

print("Práctica superada: desarmar y agrupar da el ranking.")
