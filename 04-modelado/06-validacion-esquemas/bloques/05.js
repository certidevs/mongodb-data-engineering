try {
  db.productos.updateOne({ _id: 901 }, { $set: { stock: 8 } })
} catch (e) {
  print(e.message)
}
db.runCommand({ collMod: "productos", validationLevel: "moderate" }).ok
db.productos.updateOne({ _id: 901 }, { $set: { stock: 8 } })
