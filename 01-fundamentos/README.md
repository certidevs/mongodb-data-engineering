# Módulo 01. Fundamentos

| Lección | Carpeta |
|---|---|
| Tu primera base de datos en MongoDB | [`01-primer-contacto`](01-primer-contacto/) |
| Conceptos de NoSQL y tipos de bases de datos | [`02-nosql-conceptos`](02-nosql-conceptos/) |
| Modelo de documentos, BSON y colecciones | [`03-modelo-documentos`](03-modelo-documentos/) |
| Arquitectura de MongoDB | [`04-arquitectura`](04-arquitectura/) |
| Casos de uso de MongoDB frente a SQL | [`05-casos-uso-sql-vs-nosql`](05-casos-uso-sql-vs-nosql/) |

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
