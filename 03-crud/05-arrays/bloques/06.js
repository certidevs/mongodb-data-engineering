const visto = (p, f) => ({ producto_id: p, fecha: new Date(f) })
db.clientes.updateOne({ _id: 24 }, { $push: { vistos: {
  $each: [visto(101, "2025-12-01"), visto(131, "2025-12-02"), visto(116, "2025-12-03")],
  $sort: { fecha: -1 }, $slice: 5
} } })
db.clientes.updateOne({ _id: 24 }, { $push: { vistos: {
  $each: [visto(133, "2025-12-10"), visto(127, "2025-12-11"), visto(107, "2025-12-12")],
  $sort: { fecha: -1 }, $slice: 5
} } })
db.clientes.findOne({ _id: 24 }, { _id: 0, vistos: 1 })
