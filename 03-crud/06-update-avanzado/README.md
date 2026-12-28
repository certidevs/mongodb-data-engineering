# Actualizaciones avanzadas y en bloque

Recalcula totales en el servidor con una pipeline de actualización, usa findOneAndUpdate, sort, replaceOne y bulkWrite y evita que dos cambios se pisen.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 03-crud/06-update-avanzado/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
