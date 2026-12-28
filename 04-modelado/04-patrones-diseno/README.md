# Patrones de diseño en MongoDB

Aplica en MongoDB los patrones calculado, subconjunto, atributos y versionado de esquema a una tienda que crece, midiendo cada problema antes y después.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 04-modelado/04-patrones-diseno/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
