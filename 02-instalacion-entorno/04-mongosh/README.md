# mongosh para explorar y automatizar MongoDB

Entra en la base de Brújula con mongosh, mira lo que hay sin perderte, escribe en la base correcta y lanza tus consultas desde un guion.

- `datos/agotandose.js`
- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`
- `ordenes.sh`: las órdenes de terminal de la lección, en orden

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 02-instalacion-entorno/04-mongosh/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
