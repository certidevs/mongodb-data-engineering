db.cola.insertOne({ _id: 1, tipo: "enviar factura", estado: "pendiente" })
const sacar = () => db.cola.findOneAndDelete({ estado: "pendiente" })
sacar().tipo
sacar().tipo
const tarea = sacar()
tarea ? tarea.tipo : "No quedan tareas"
