const precios = [[901, "5.00"], [902, "12.90"], [904, "1.00"]]
precios.forEach(([id, precio]) =>
  db.productos.updateOne({ _id: id }, { $set: { precio: Decimal128(precio) } }))
const cambio = db.runCommand({ collMod: "productos", validationLevel: "constraint" })
print("constraint activado:", cambio.ok)
