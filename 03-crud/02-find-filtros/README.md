# Consultas con find y operadores de filtro

Filtra documentos en MongoDB con find y countDocuments, con operadores de comparación y lógicos, expresiones regulares y $expr, y detecta los campos que faltan.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 03-crud/02-find-filtros/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
