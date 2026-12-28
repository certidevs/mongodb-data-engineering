// Práctica 3: Actualizar el stock
//
// Sube el stock del producto 1 en 5 unidades con `$inc` y baja el de
// todos los productos con stock menor que 10 a cero con `updateMany`.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 03-crud/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_3.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_3_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_stock.drop()
  db.practicas_stock.insertMany([
    { _id: 1, nombre: "Casco Veleta", stock: 12 },
    { _id: 2, nombre: "Gorro Posets", stock: 3 },
    { _id: 3, nombre: "Guantes Aneto", stock: 7 }
  ])
}

// Aplica los dos cambios y devuelve el número de documentos modificados en total.
function ajustar() {
  const subido = db.practicas_stock.updateOne({ _id: 1 }, { $inc: { stock: 5 } })
  const bajados = db.practicas_stock.updateMany({ stock: { $lt: 10 } }, { $set: { stock: 0 } })
  return subido.modifiedCount + bajados.modifiedCount
}
// El stock actual del producto que se pide por identificador.
function stock_de(id) {
  return db.practicas_stock.findOne({ _id: id }).stock
}

preparar();

comprobar(ajustar() === 3, "Se modifican los tres productos")
comprobar(stock_de(1) === 17, "El casco pasa de 12 a 17")
comprobar(stock_de(2) === 0 && stock_de(3) === 0, "Los de menos de 10 quedan a cero")

print("Práctica superada: el stock queda como pediste.")
