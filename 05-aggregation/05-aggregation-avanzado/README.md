# Etapas avanzadas del aggregation pipeline

Saca en una sola consulta la cabecera de ventas, los tramos de importe y los líderes de cada categoría con $facet, $bucket y $topN.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 05-aggregation/05-aggregation-avanzado/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
