const tienda = db.getSiblingDB("brujula")

function intento(que, accion) {
  try {
    accion()
    print(`${que}: permitido`)
  } catch (error) {
    print(`${que}: ${error.codeName}`)
  }
}

intento("leer la vista ventas", () => tienda.ventas.findOne())
intento("leer los clientes", () => tienda.clientes.findOne())
intento("escribir un producto", () => {
  tienda.productos.insertOne({ _id: 999 })
  tienda.productos.deleteOne({ _id: 999 })
})
intento("borrar una colección", () => tienda.borrame.drop())
intento("borrar la base", () => tienda.dropDatabase())
intento("crear usuarios", () => tienda.createUser({ user: "x", pwd: "xyz", roles: [] }))
