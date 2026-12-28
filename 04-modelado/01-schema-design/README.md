# Principios de schema design en MongoDB

Decide qué va en cada documento de una tienda a partir de sus consultas, con el proceso de diseño de MongoDB en cuatro pasos y medidas en mongosh.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 04-modelado/01-schema-design/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
