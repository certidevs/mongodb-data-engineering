function cronometrar(accion) {
  const inicio = Date.now()
  const resultado = accion()
  print(Date.now() - inicio, "ms")
  return resultado
}
cronometrar(() => db.pedidos.updateMany(
  { "cliente._id": 141 }, { $set: { "cliente.ciudad": "Sevilla" } }
))
