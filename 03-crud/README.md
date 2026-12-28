# Módulo 03. CRUD

| Lección | Carpeta |
|---|---|
| Inserción de documentos con insertOne e insertMany | [`01-insert`](01-insert/) |
| Consultas con find y operadores de filtro | [`02-find-filtros`](02-find-filtros/) |
| Proyecciones, cursores y control de resultados | [`03-find-proyecciones-cursor`](03-find-proyecciones-cursor/) |
| Actualización de documentos con update | [`04-update`](04-update/) |
| Consultar y actualizar arrays | [`05-arrays`](05-arrays/) |
| Actualizaciones avanzadas y en bloque | [`06-update-avanzado`](06-update-avanzado/) |
| Eliminación de documentos con delete | [`07-delete`](07-delete/) |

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
