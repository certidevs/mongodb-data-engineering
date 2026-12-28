# Consultar y actualizar arrays

Busca en arrays de valores y de documentos con $elemMatch, $size y $all, y cambia elementos concretos con $, arrayFilters, $push, $addToSet y $pull.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 03-crud/05-arrays/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
