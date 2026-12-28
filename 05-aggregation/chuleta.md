# Chuleta: Aggregation Framework

Un pipeline es una lista de etapas: cada una recibe documentos y entrega
otros. Escribe `db.coleccion.aggregate([etapa, etapa, ...])`.

| Etapa | Qué hace |
|---|---|
| `$match` | Filtra, como `find`. Pónla al principio para recortar antes de calcular |
| `$project` | Elige y renombra campos; calcula nuevos con expresiones |
| `$group` | Agrupa y acumula con `$sum`, `$avg`, `$min`, `$max`, `$count` |
| `$sort` | Ordena: `1` ascendente, `-1` descendente |
| `$limit` / `$skip` | Recorta y salta documentos |
| `$lookup` | Une con otra colección por un campo común |
| `$unwind` | Desarma un array en un documento por elemento |
| `$addFields` | Añade campos sin quitar los demás |
| `$count` | Cuenta los documentos que llegan |

## Expresiones habituales

| Quieres | Escribe |
|---|---|
| Sumar el precio por las unidades | `{ $multiply: ["$precio", "$unidades"] }` |
| El día de una fecha | `{ $dateToString: { format: "%Y-%m-%d", date: "$fecha" } }` |
| El mes de una fecha | `{ $dateToString: { format: "%Y-%m", date: "$fecha" } }` |
| Contar documentos | `{ $sum: 1 }` |
| Condicional | `{ $cond: [condición, si, no] }` |
| Primer valor distinto | `{ $first: "$campo" }` |
| Agrupar por varios campos | `_id: { canal: "$canal", estado: "$estado" }` |

Una vista es un pipeline guardado: `db.createView("nombre", "coleccion", pipeline)`.
Se lee con `find` como una colección, pero se calcula al consultar.
