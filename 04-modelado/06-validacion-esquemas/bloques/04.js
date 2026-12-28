db.productos.find({ $nor: [{ $jsonSchema: esquema }] }, { nombre: 1, precio: 1 })
