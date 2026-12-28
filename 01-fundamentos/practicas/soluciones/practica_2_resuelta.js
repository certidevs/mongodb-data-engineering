// Práctica 2: Un pedido con cliente y líneas
//
// Lee el pedido 9001, que ya está guardado con el cliente incrustado
// y una línea por producto.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 01-fundamentos/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_2.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_2_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_pedidos.drop()
  db.practicas_pedidos.insertOne({
    _id: 9001, canal: "Web", estado: "Pendiente",
    cliente: { _id: 24, nombre: "Martín Marín", ciudad: "Barcelona" },
    lineas: [
      { producto_id: 131, nombre: "Bastones Veleta", unidades: 2 },
      { producto_id: 133, nombre: "Cantimplora térmica Ésera", unidades: 1 }
    ],
    total: Decimal128("122.90")
  })
}

// La ciudad del cliente del pedido 9001.
function ciudad_del_cliente() {
  const doc = db.practicas_pedidos.findOne({ _id: 9001 }, { "cliente.ciudad": 1, _id: 0 })
  return doc.cliente.ciudad
}
// Las unidades de todas las líneas del pedido 9001.
function unidades_totales() {
  const doc = db.practicas_pedidos.findOne({ _id: 9001 })
  return doc.lineas.reduce((suma, linea) => suma + linea.unidades, 0)
}

preparar();

comprobar(ciudad_del_cliente() === "Barcelona", "El cliente es de Barcelona")
comprobar(unidades_totales() === 3, "Dos bastones y una cantimplora: tres unidades")

print("Práctica superada: el documento anidado se lee bien.")
