function cambiarClave(clave) {
  const inicio = Date.now()
  sh.reshardCollection("brujula.pedidos", clave)
  print((Date.now() - inicio) / 1000, "segundos")
}
cambiarClave({ "cliente._id": "hashed" })
