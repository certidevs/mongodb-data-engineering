# Etapas básicas del aggregation pipeline

Usa $match, $project, $sort, $limit y $skip para filtrar, transformar y paginar pedidos.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 05-aggregation/02-aggregation-basico/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
