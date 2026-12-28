# Modelo de documentos, BSON y colecciones

Qué tipos guarda un documento de MongoDB, por qué el dinero va en Decimal128, cómo nace el _id, qué se pierde al exportar a JSON y cuánto cabe en un documento.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 01-fundamentos/03-modelo-documentos/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.

Los bloques con el comentario `Da error a propósito` fallan porque la lección enseña ese error.
