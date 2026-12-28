# Actualización de documentos con update

Cambia precios y stock en MongoDB con updateOne y updateMany, lee matchedCount y modifiedCount, evita el stock negativo y controla qué crea un upsert.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 03-crud/04-update/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
