({
  datos: db.pedidos.dataSize(),
  disco: db.pedidos.storageSize()
})
const s = db.stats();
({
  datos: s.dataSize,
  disco: s.storageSize,
  indices: s.indexSize
})
