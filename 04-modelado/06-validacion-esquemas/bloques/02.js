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
