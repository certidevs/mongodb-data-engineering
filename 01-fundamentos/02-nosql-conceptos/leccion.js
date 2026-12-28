// Conceptos de NoSQL y tipos de bases de datos
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. El mismo pedido en un documento ===

db.pedidos.findOne(
  { _id: 56128 },
  { _id: 0, canal: 1, "lineas.nombre": 1, "lineas.unidades": 1, "lineas.precio": 1 }
)

// === 2. Lo que se paga al cambiar un nombre ===

db.productos.updateOne(
  { _id: 104 },
  { $set: { nombre: "Zapatillas Ordesa 2" } }
)
db.pedidos.updateMany(
  { "lineas.producto_id": 104 },
  { $set: { "lineas.$.nombre": "Zapatillas Ordesa 2" } }
)

db.productos.findOne(
  { _id: 104 },
  { _id: 0, nombre: 1 }
)

// === 3. Sin esquema no quiere decir sin reglas ===

// Da error a propósito: Document failed validation
db.createCollection("avisos", {
  validator: {
    $jsonSchema: {
      required: ["cliente_id", "mensaje"],
      properties: {
        cliente_id: { bsonType: "int" },
        mensaje: { bsonType: "string" }
      }
    }
  }
})
db.avisos.insertOne({ cliente_id: 1125, mensaje: "Tu pedido ha salido" })
db.avisos.insertOne({ cliente_id: "1125" })

// === 4. Tu turno ===

db.pedidos.countDocuments({ "lineas.producto_id": 101 })
