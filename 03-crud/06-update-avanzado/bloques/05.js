db.tareas.insertMany([
  { _id: 1, tipo: "enviar factura", estado: "pendiente",
    creada: ISODate("2025-12-31T09:00:00Z") },
  { _id: 2, tipo: "preparar paquete", estado: "pendiente",
    creada: ISODate("2025-12-31T08:00:00Z") }
])
db.tareas.updateOne(
  { estado: "pendiente" }, { $set: { estado: "en curso" } }, { sort: { creada: 1 } }
)
db.tareas.findOneAndUpdate(
  { estado: "pendiente" }, { $set: { estado: "en curso" } },
  { sort: { creada: 1 }, returnDocument: "after" }
)
