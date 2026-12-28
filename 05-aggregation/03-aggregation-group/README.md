# Etapa $group y acumuladores en el aggregation pipeline

Agrupa pedidos de Brújula con $group para calcular el gasto por cliente, medias, recuentos y listas.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 05-aggregation/03-aggregation-group/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
