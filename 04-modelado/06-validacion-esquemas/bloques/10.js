db.createCollection("pedidos_nuevos", { validator: { $jsonSchema: {
  properties: { lineas: { bsonType: "array", minItems: 1, items: {
    required: ["producto_id"], properties: { producto_id: { bsonType: "int" } }
  } } }
} } })
db.pedidos_nuevos.insertOne({ lineas: [{ producto_id: 999 }] })
db.productos.countDocuments({ _id: 999 })
