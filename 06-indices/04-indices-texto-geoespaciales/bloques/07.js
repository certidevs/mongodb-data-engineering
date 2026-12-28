db.productos.countDocuments({ $text: { $search: "batería" } })
db.productos.countDocuments({ $text: { $search: "bateria" } })
buscar("batería")
const raiz = (texto) => db.productos.find(
  { $text: { $search: texto } }
).explain().queryPlanner.winningPlan.parsedTextQuery.terms
raiz("batería")
raiz("bateria")
