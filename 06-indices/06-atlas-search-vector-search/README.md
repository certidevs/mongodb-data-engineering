# Búsqueda de texto y búsqueda vectorial

Buscar en el catálogo con MongoDB Search y un analizador que ignora tildes, tolerar errores de tecleo, dar peso al nombre, autocompletar y contar por categoría.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 06-indices/06-atlas-search-vector-search/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Un índice de búsqueda tarda unos segundos en estar `READY`. Si se queda en `PENDING`, mira cuánto
espacio le queda a Docker: el buscador no construye índices nuevos con el disco por encima del 85 %, y
sigue solo cuando baja del 80 %.
