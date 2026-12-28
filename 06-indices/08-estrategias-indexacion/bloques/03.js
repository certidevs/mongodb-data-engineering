const informe = () => {
  db.adminCommand({ fsync: 1 })
  const etapa = { $collStats: { storageStats: { scale: 1024 } } }
  const datos = db.pedidos.aggregate([etapa]).toArray()[0]
  return db.pedidos.aggregate([{ $indexStats: {} }]).toArray()
    .map((i) => ({ indice: i.name, usos: Number(i.accesses.ops),
      KB: datos.storageStats.indexSizes[i.name] }))
    .sort((a, b) => a.indice.localeCompare(b.indice))
}
console.table(informe())
