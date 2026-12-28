// Práctica 2: Incrustar o referenciar
//
// Dos pedidos guardan el cliente de dos maneras: uno lo incrustaba y otro
// solo guarda su `_id`. Detecta cuál es cuál.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 04-modelado/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_pedidos.drop()
  db.practicas_pedidos.insertOne({ _id: 1, cliente: { _id: 24, nombre: "Martín Marín" } })
  db.practicas_pedidos.insertOne({ _id: 2, cliente_id: 24 })
}

// Devuelve "incrustado" o "referencia" según cómo guarda el pedido su cliente.
function forma_de(id) {
  const doc = db.practicas_pedidos.findOne({ _id: id })
  return typeof doc.cliente === "object" ? "incrustado" : "referencia"
}

preparar();

comprobar(forma_de(1) === "incrustado", "El pedido 1 lleva el cliente dentro")
comprobar(forma_de(2) === "referencia", "El pedido 2 solo guarda el identificador")

print("Práctica superada: distinguir inc rustar de referenciar es mirar el documento.")
