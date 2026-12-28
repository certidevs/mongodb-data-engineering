const ers = { estado: 1, total: 1, fecha: -1 }
const res = { total: 1, estado: 1, fecha: -1 }
db.pedidos.createIndex(ers)
db.pedidos.createIndex(res)
coste(entregados("200").hint(esr))
coste(entregados("200").hint(ers))
coste(entregados("200").hint(res))
