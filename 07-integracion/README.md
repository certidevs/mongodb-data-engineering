# Módulo 07. Integración

| Lección | Carpeta |
|---|---|
| MongoDB desde Node.js con el driver oficial | [`01-nodejs-driver`](01-nodejs-driver/) |
| MongoDB con Node.js y Mongoose | [`02-nodejs-mongoose`](02-nodejs-mongoose/) |
| Una API con Express y Zod | [`03-api-express`](03-api-express/) |
| MongoDB con Python y PyMongo | [`04-python-pymongo`](04-python-pymongo/) |
| PyMongo asíncrono | [`05-python-asincrono`](05-python-asincrono/) |
| MongoDB con Java y Spring Data MongoDB | [`06-java-spring-data`](06-java-spring-data/) |
| Buenas prácticas de conexión a MongoDB | [`07-conexiones-buenas-practicas`](07-conexiones-buenas-practicas/) |
| Transacciones multi-documento y change streams | [`08-transacciones-change-streams`](08-transacciones-change-streams/) |
| Change streams | [`09-change-streams`](09-change-streams/) |

Antes de ejecutar nada, desde la carpeta del repositorio:

```bash
uv sync
uv run python datos/descargar.py
docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js
```

La explicación de cada lección está en el curso. Además de las lecciones,
esta carpeta tiene `practicas/`: prácticas nuevas para rellenar, con su solución en `practicas/soluciones/`.
Cuando un módulo tiene sintaxis que pesa, también tiene su `chuleta.md`.
