# Desnormalización y validación de esquemas en MongoDB

Decide qué copias de un dato deben cambiar y cuáles no, actualízalas con updateMany o una transacción y localiza las que ya no coinciden en MongoDB.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 04-modelado/05-desnormalizacion-validacion/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
