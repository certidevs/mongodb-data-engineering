# Introducción a los índices en MongoDB

Por qué una consulta que devuelve tres pedidos lee 6.273, cómo lo arregla un índice, cuánto cuesta mantenerlo y cómo impedir correos repetidos.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 06-indices/01-indices-introduccion/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
