const casos = {
  "precio, producto normal": () => db.productos.findOne({ _id: 101 }, { precio: 1 }),
  "precio, con 1.000 reseñas": () => db.ficha.findOne({ _id: 101 }, { precio: 1 }),
  "todo, con 1.000 reseñas": () => db.ficha.findOne({ _id: 101 })
}
const mejor = {}
for (let tanda = 0; tanda < 100; tanda++) {
  for (const [nombre, leer] of Object.entries(casos).sort(() => Math.random() - 0.5)) {
    const inicio = performance.now()
    for (let i = 0; i < 5; i++) leer()
    mejor[nombre] = Math.min(mejor[nombre] ?? Infinity, performance.now() - inicio)
  }
}
for (const nombre in casos) print(mejor[nombre].toFixed(2), "ms:", nombre)
