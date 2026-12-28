db.productos.updateOne(
  { _id: 104 },
  { $set: { nombre: "Zapatillas Ordesa 2" } }
)
db.pedidos.updateMany(
  { "lineas.producto_id": 104 },
  { $set: { "lineas.$.nombre": "Zapatillas Ordesa 2" } }
)
