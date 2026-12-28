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
