# Estrategias de indexación en MongoDB

Medir el tamaño y el uso de cada índice, ocultar antes de borrar y elegir un índice parcial, TTL o wildcard según lo que consultas.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 06-indices/08-estrategias-indexacion/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
