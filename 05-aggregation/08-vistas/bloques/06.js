db.createView("clientes_publicos", "clientes", [
  { $project: { nombre: 1, direccion: 1 } }
])

db.clientes_publicos.findOne()
