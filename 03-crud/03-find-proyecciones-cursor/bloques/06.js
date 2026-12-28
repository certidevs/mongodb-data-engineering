const conSkip = db.pedidos.find().sort({ _id: 1 }).skip(6260).limit(20)
conSkip.explain("executionStats").executionStats.totalKeysExamined
const tras = { _id: { $gt: 56260 } }
const conMarcador = db.pedidos.find(tras).sort({ _id: 1 }).limit(20)
conMarcador.explain("executionStats").executionStats.totalKeysExamined
