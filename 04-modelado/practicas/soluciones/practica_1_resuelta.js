// Práctica 1: Validar un cupón
//
// Crea la colección `practicas_cupones` con una validación `$jsonSchema`
// que exija `codigo` como texto y `descuento` entre 0 y 1.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 04-modelado/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  db.practicas_cupones.drop()
}

// Crea la colección con la validación indicada.
function crear_coleccion() {
  db.createCollection("practicas_cupones", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["codigo", "descuento"],
        properties: {
          codigo: { bsonType: "string" },
          descuento: { bsonType: [ "int", "double", "decimal" ], minimum: 0, maximum: 1 }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  })
}
// Intenta guardar el documento y devuelve true si se guarda.
function acepta(doc) {
  try {
    db.practicas_cupones.insertOne(doc)
    return true
  } catch (e) {
    return false
  }
}

preparar();

crear_coleccion()
comprobar(acepta({ codigo: "VELETA10", descuento: 0.1 }), "Un cupón válido se guarda")
comprobar(!acepta({ codigo: "MALO", descuento: 2 }), "Un descuento mayor que 1 se rechaza")
comprobar(!acepta({ descuento: 0.1 }), "Sin código no se guarda")
comprobar(db.practicas_cupones.countDocuments() === 1, "Solo queda el válido")

print("Práctica superada: la validación guarda lo bueno y rechaza lo malo.")
