# Agregar por fechas y rellenar huecos

Agrupa las ventas por mes y zona horaria, completa meses sin ventas y calcula diferencias entre fechas.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 05-aggregation/06-aggregation-fechas/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
