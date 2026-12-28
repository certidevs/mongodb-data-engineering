function mediana(operacion) {
  const tiempos = []
  for (let i = 0; i < 5; i++) {
    const inicio = Date.now()
    operacion()
    tiempos.push(Date.now() - inicio)
  }
  return tiempos.sort((a, b) => a - b)[2]
}

console.table({
  "leer la vista": mediana(() => db.ventas_mensuales_vista.find().toArray()),
  "leer lo guardado": mediana(() => db.ventas_mensuales_guardadas.find().toArray()),
  "refrescar con $merge": mediana(() =>
    db.pedidos.aggregate([...ventasPorMes, guardar]).toArray()),
  "rehacer con $out": mediana(() => db.pedidos.aggregate(
    [...ventasPorMes, { $out: "ventas_mensuales_reemplazadas" }]).toArray())
})
