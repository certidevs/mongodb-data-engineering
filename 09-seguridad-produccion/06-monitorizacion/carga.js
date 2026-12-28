const fin = Date.now() + 60000
while (Date.now() < fin) {
  const producto = 101 + Math.floor(Math.random() * 36)
  db.visitas.insertOne({ producto, fecha: new Date() })
  db.productos.findOne({ _id: 101 + Math.floor(Math.random() * 36) })
  db.pedidos.updateOne(
    { _id: 50001 + Math.floor(Math.random() * 6273) },
    { $set: { visto: true } }
  )
  sleep(10)
}
