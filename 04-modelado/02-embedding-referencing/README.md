# Embedding vs referencing en MongoDB

Decide si un dato va dentro del documento o en otra colección con tres preguntas, y mide en mongosh lo que cuesta un producto con mil reseñas dentro.

- `../../datos/tiempos.js`: el programa que mide las lecturas; en el contenedor es `/datos/tiempos.js`
- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 04-modelado/02-embedding-referencing/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
