# Relaciones one-to-one, one-to-many y many-to-many en documentos

Modela en MongoDB la relación de muchos a muchos entre productos y rutas de montaña, consúltala en los dos sentidos y encuentra las referencias sueltas.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 04-modelado/03-relaciones/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
