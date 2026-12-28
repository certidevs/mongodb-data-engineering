# Módulo 04. Modelado

| Lección | Carpeta |
|---|---|
| Principios de schema design en MongoDB | [`01-schema-design`](01-schema-design/) |
| Embedding vs referencing en MongoDB | [`02-embedding-referencing`](02-embedding-referencing/) |
| Relaciones one-to-one, one-to-many y many-to-many en documentos | [`03-relaciones`](03-relaciones/) |
| Patrones de diseño en MongoDB | [`04-patrones-diseno`](04-patrones-diseno/) |
| Desnormalización y validación de esquemas en MongoDB | [`05-desnormalizacion-validacion`](05-desnormalizacion-validacion/) |
| Validación de esquemas | [`06-validacion-esquemas`](06-validacion-esquemas/) |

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
