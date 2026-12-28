# Chuleta: índices y `explain`

| Quieres | Escribe |
|---|---|
| Crear un índice simple | `db.pedidos.createIndex({ canal: 1 })` |
| Crear un compuesto | `db.pedidos.createIndex({ canal: 1, fecha: -1 })` |
| Crear un índice de texto | `db.productos.createIndex({ nombre: "text", descripcion: "text" })` |
| Ver los índices de una colección | `db.pedidos.getIndexes()` |
| Borrar un índice | `db.pedidos.dropIndex("canal_1")` |
| Ver el plan de una consulta | `db.pedidos.find({ canal: "Web" }).explain("executionStats")` |

## Lee el plan

| Ves | Significa |
|---|---|
| `IXSCAN` | Recorre un índice: lo que buscas está en las claves |
| `COLLSCAN` | Lee la colección entera: no hay índice útil para el filtro |
| `FETCH` tras `IXSCAN` | El índice localiza y luego lee los documentos |
| `nReturned` | Documentos que cumplen el filtro |
| `executionTimeMillis` | Tiempo real de la consulta |

Un índice compuesto sirve para los filtros sobre sus primeros campos, en
orden: si filtras por `fecha` pero el índice empieza por `canal`, no lo
usará. Crea el índice con los campos en el orden en que filtras.
