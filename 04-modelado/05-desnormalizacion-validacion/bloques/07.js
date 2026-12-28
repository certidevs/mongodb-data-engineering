db.runCommand({ collMod: "pedidos", validator: { $jsonSchema: {
  properties: {
    cliente: { required: ["_id", "nombre", "ciudad"] },
    total: { bsonType: "double" }
  }
} } }).ok
const pedido = {
  _id: 60000, cliente: { _id: 141, nombre: "Vera Castro", ciudad: "Zaragoza" }
}
db.pedidos.insertOne({ ...pedido, total: 199.00 })
db.runCommand({ collMod: "pedidos", validator: { $jsonSchema: {
  properties: {
    cliente: { required: ["_id", "nombre", "ciudad"] },
    total: { bsonType: ["int", "double", "decimal"] }
  }
} } }).ok
db.pedidos.insertOne({ ...pedido, total: 199.00 })
