# Módulo 05. Aggregation

| Lección | Carpeta |
|---|---|
| Introducción al aggregation pipeline de MongoDB | [`01-aggregation-introduccion`](01-aggregation-introduccion/) |
| Etapas básicas del aggregation pipeline | [`02-aggregation-basico`](02-aggregation-basico/) |
| Etapa $group y acumuladores en el aggregation pipeline | [`03-aggregation-group`](03-aggregation-group/) |
| Etapas $lookup y $unwind en el aggregation pipeline | [`04-aggregation-lookup-unwind`](04-aggregation-lookup-unwind/) |
| Etapas avanzadas del aggregation pipeline | [`05-aggregation-avanzado`](05-aggregation-avanzado/) |
| Agregar por fechas y rellenar huecos | [`06-aggregation-fechas`](06-aggregation-fechas/) |
| Funciones de ventana | [`07-aggregation-ventanas`](07-aggregation-ventanas/) |
| Vistas y resultados guardados | [`08-vistas`](08-vistas/) |
| Colecciones de series temporales | [`09-series-temporales`](09-series-temporales/) |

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
