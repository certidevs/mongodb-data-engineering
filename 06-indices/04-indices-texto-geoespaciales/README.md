# Índices de texto y geoespaciales en MongoDB

Buscar palabras en las descripciones con un índice de texto en español, ordenar por relevancia y localizar puntos cercanos con 2dsphere.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 06-indices/04-indices-texto-geoespaciales/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
