# Chuleta: tu primer contacto con `mongosh`

| Quieres | Escribe |
|---|---|
| Ver las colecciones de la base | `show collections` |
| Leer un documento por su identificador | `db.productos.findOne({ _id: 101 })` |
| Leer por un campo | `db.productos.findOne({ nombre: "Botas Aneto" })` |
| Elegir los campos que devuelven | `db.productos.findOne({ _id: 101 }, { nombre: 1, precio: 1, _id: 0 })` |
| Ver varios documentos | `db.pedidos.find({ canal: "Web" })` |
| Contar documentos | `db.pedidos.countDocuments({ estado: "Pendiente" })` |
| Conocer el tamaño de una colección | `db.pedidos.dataSize()` |
| Ver el estado del servidor | `db.serverStatus()` |
| Cambiar de base de datos | `use brujula` |

Recuerda: los importes se guardan como `Decimal128("129.90")`, no como número,
y las fechas con zona horaria, con `new Date()`.
