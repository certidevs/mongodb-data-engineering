const fichas = db.productos.find().toArray()
const nombres = fichas.flatMap(
  p => Object.keys(p.caracteristicas)
)
new Set(nombres).size
const cuantas = fichas.map(
  p => Object.keys(p.caracteristicas).length
)
print([
  Math.min(...cuantas),
  Math.max(...cuantas)
])
