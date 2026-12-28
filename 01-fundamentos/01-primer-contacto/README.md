# Tu primera base de datos en MongoDB

Arranca MongoDB con Docker, carga la tienda Brújula, lee documentos reales con mongosh y resuelve tu primer error de conexión.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 01-fundamentos/01-primer-contacto/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
