sh.shardAndDistributeCollection("brujula.pedidos", { fecha: 1 }, false,
  { numInitialChunks: 2 }).ok
function reparto() {
  return db.pedidos.aggregate([{ $collStats: { count: {} } }]).toArray()
    .map((s) => `${s.shard}: ${s.count}`).sort()
}
reparto()
const nuevos = Array.from({ length: 1000 }, (_, i) => ({
  _id: 70000 + i, fecha: new Date(), canal: "Web", estado: "Entregado",
  cliente: { _id: 1 + (i % 1200) }, total: Decimal128("49.90") }))
db.pedidos.insertMany(nuevos).acknowledged
reparto()
