const migrar = [
  { $set: { atributos: { $objectToArray: "$caracteristicas" }, version_esquema: 2 } },
  { $unset: "caracteristicas" }
]
db.productos.updateMany({ categoria: "Acampada", version_esquema: { $ne: 2 } }, migrar)
const nuevo = { "atributos.k": "peso" }
const antiguo = { "caracteristicas.peso": { $exists: true } }
print(db.productos.countDocuments(nuevo), "con el formato nuevo")
print(db.productos.countDocuments(antiguo), "con el antiguo")
print(db.productos.countDocuments({ $or: [nuevo, antiguo] }), "con cualquiera de los dos")
db.productos.updateMany({ version_esquema: { $ne: 2 } }, migrar)
print(db.productos.countDocuments(nuevo), "al terminar")
