# explain() para analizar planes de ejecución en MongoDB

Leer explain con tres cifras, reconocer COLLSCAN, IXSCAN, FETCH y SORT, comprobar una consulta cubierta y pedir el plan de una agregación.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 06-indices/02-explain-rendimiento/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
