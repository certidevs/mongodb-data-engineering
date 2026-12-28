# Proyecciones, cursores y control de resultados

Elige campos, ordena y divide en páginas los resultados en MongoDB, ordena textos en español con collation y compara skip con la paginación por marcador sobre _id.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 03-crud/03-find-proyecciones-cursor/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
