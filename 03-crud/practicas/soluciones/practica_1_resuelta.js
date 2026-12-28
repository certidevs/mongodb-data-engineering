// Práctica 1: Añadir y no duplicar
//
// Guarda un pedido con tu propio `_id` y, si ya existe, no lo dupliques:
// captura el error E11000 y devuelve `ya estaba`.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 03-crud/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_pedidos.drop()
}

// Guarda el pedido con `_id` 9001. Devuelve "nuevo" o "ya estaba".
function guardar_pedido() {
  try {
    db.practicas_pedidos.insertOne({ _id: 9001, canal: "Web", total: Decimal128("29.90") })
    return "nuevo"
  } catch (e) {
    if (e.code === 11000) return "ya estaba"
    throw e
  }
}

preparar();

comprobar(guardar_pedido() === "nuevo", "La primera vez se guarda")
comprobar(guardar_pedido() === "ya estaba", "La segunda vez no duplica")
comprobar(db.practicas_pedidos.countDocuments() === 1, "Debería haber un solo pedido")

print("Práctica superada: repetir la inserción no duplica el pedido.")
