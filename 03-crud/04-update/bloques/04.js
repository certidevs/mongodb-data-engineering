db.productos.updateOne(
  { _id: 101 }, { $inc: { stock: 10 }, $currentDate: { actualizado: true } }
)
db.productos.findOne({ _id: 101 }, { _id: 0, stock: 1, actualizado: 1 })
db.productos.updateMany({ categoria: "Calzado" }, { $set: { oferta: "enero" } })
db.productos.updateMany({ categoria: "Calzado" }, { $unset: { oferta: "" } })
