# Índices simples, compuestos y multikey en MongoDB

Elegir el orden de los campos de un índice compuesto midiendo, entender los prefijos y la regla ESR y saber qué hace un índice multikey.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 06-indices/03-indices-simples-compuestos/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
