# Etapas $lookup y $unwind en el aggregation pipeline

Une pedidos con productos mediante $lookup, descompone sus líneas con $unwind y calcula ventas por categoría sin duplicar importes.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 05-aggregation/04-aggregation-lookup-unwind/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
