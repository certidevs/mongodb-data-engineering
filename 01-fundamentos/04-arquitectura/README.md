# Arquitectura de MongoDB

Qué hay entre tu consulta y el disco. El cliente y su driver, el proceso mongod, el motor WiredTiger con su caché y su diario, y lo que ahorra la compresión.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 01-fundamentos/04-arquitectura/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
