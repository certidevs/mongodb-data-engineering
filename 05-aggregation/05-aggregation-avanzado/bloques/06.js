const enorme = [
  { $set: { copia: { $range: [0, 40] } } },
  { $unwind: "$copia" },
  { $sort: { copia: 1, total: 1 } },
  { $skip: 250919 }
]

db.pedidos.aggregate(enorme, { allowDiskUse: false }).itcount()

db.pedidos.aggregate(enorme).itcount()

db.pedidos.explain("executionStats").aggregate(enorme).stages.find(e => e.$sort).usedDisk
