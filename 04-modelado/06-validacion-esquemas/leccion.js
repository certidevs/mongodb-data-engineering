// Validación de esquemas
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Sin reglas entra todo ===

db.productos.insertOne({ _id: 901, nombre: "Cantimplora", categoria: "Accesorios",
  precio: -5, stock: 10 })
db.productos.insertOne({ _id: 902, nombre: "Funda de saco", categoria: "Acampada",
  precio: "12,90", stock: 5 })
db.productos.find({}, { _id: 0, nombre: 1, precio: 1 }).sort({ precio: 1 }).limit(1)
db.productos.find({}, { _id: 0, nombre: 1, precio: 1 }).sort({ precio: -1 }).limit(1)

// === 2. El contrato con $jsonSchema ===

const esquema = {
  bsonType: "object",
  required: ["nombre", "categoria", "precio", "stock"],
  properties: {
    nombre: { bsonType: "string" },
    categoria: { bsonType: "string" },
    precio: { bsonType: ["int", "double", "decimal"], minimum: 0 },
    stock: { bsonType: "int", minimum: 0 }
  }
}
db.runCommand({ collMod: "productos", validator: { $jsonSchema: esquema } }).ok

// === 3. El error y su motivo ===

try {
  db.productos.insertOne({ _id: 903, nombre: "Gorro", categoria: "Ropa",
    precio: -5, stock: 3 })
} catch (e) {
  printjson(e.errInfo.details)
}

// === 4. Los que ya incumplían ===

db.productos.find({ $nor: [{ $jsonSchema: esquema }] }, { nombre: 1, precio: 1 })

try {
  db.productos.updateOne({ _id: 901 }, { $set: { stock: 8 } })
} catch (e) {
  print(e.message)
}
db.runCommand({ collMod: "productos", validationLevel: "moderate" }).ok
db.productos.updateOne({ _id: 901 }, { $set: { stock: 8 } })

// === 5. Nivel y acción ===

db.runCommand({ collMod: "productos",
  validationLevel: "strict", validationAction: "warn" }).ok
db.productos.insertOne({ _id: 904, nombre: "Linterna", categoria: "Electrónica",
  precio: -1, stock: 2 })
db.adminCommand({ getLog: "global" }).log.filter(
  (l) => l.includes("would fail validation")
).map((l) => JSON.parse(l).attr.document)

// === 6. Ver las reglas activas ===

db.getCollectionInfos({ name: "productos" })[0].options

// === 7. constraint: que todos cumplan ===

// Da error a propósito: Cannot upgrade validationLevel to 'constraint': the collection contains documents that do not satisfy the validator
db.runCommand({ collMod: "productos",
  validationLevel: "strict", validationAction: "error" }).ok
db.runCommand({ collMod: "productos", prepareConstraintValidationLevel: true }).ok
db.runCommand({ collMod: "productos", validationLevel: "constraint" }).ok

const precios = [[901, "5.00"], [902, "12.90"], [904, "1.00"]]
precios.forEach(([id, precio]) =>
  db.productos.updateOne({ _id: id }, { $set: { precio: Decimal128(precio) } }))
const cambio = db.runCommand({ collMod: "productos", validationLevel: "constraint" })
print("constraint activado:", cambio.ok)

// === 8. Lo que un validador no comprueba ===

db.createCollection("pedidos_nuevos", { validator: { $jsonSchema: {
  properties: { lineas: { bsonType: "array", minItems: 1, items: {
    required: ["producto_id"], properties: { producto_id: { bsonType: "int" } }
  } } }
} } })
db.pedidos_nuevos.insertOne({ lineas: [{ producto_id: 999 }] })
db.productos.countDocuments({ _id: 999 })

// === 9. Tu turno ===

esquema.properties.tallas = {
  bsonType: "array", items: { bsonType: "string" }, uniqueItems: true
}
