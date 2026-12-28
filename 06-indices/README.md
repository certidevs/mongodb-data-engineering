# Módulo 06. Índices y rendimiento

| Lección | Carpeta |
|---|---|
| Introducción a los índices en MongoDB | [`01-indices-introduccion`](01-indices-introduccion/) |
| explain() para analizar planes de ejecución en MongoDB | [`02-explain-rendimiento`](02-explain-rendimiento/) |
| Índices simples, compuestos y multikey en MongoDB | [`03-indices-simples-compuestos`](03-indices-simples-compuestos/) |
| Índices de texto y geoespaciales en MongoDB | [`04-indices-texto-geoespaciales`](04-indices-texto-geoespaciales/) |
| Consultas geoespaciales | [`05-consultas-geoespaciales`](05-consultas-geoespaciales/) |
| Búsqueda de texto y búsqueda vectorial | [`06-atlas-search-vector-search`](06-atlas-search-vector-search/) |
| Búsqueda vectorial e híbrida | [`07-busqueda-vectorial`](07-busqueda-vectorial/) |
| Estrategias de indexación en MongoDB | [`08-estrategias-indexacion`](08-estrategias-indexacion/) |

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
