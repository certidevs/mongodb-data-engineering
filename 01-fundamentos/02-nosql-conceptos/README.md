# Conceptos de NoSQL y tipos de bases de datos

Qué cambia al pasar de tablas a documentos, las cuatro familias NoSQL, qué hace MongoDB cuando la red se parte y cómo poner reglas a una colección.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 01-fundamentos/02-nosql-conceptos/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
