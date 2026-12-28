db.runCommand({ collMod: "productos",
  validationLevel: "strict", validationAction: "warn" }).ok
db.productos.insertOne({ _id: 904, nombre: "Linterna", categoria: "Electrónica",
  precio: -1, stock: 2 })
db.adminCommand({ getLog: "global" }).log.filter(
  (l) => l.includes("would fail validation")
).map((l) => JSON.parse(l).attr.document)
