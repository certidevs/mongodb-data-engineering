# Módulo 02. Instalación y entorno

| Lección | Carpeta |
|---|---|
| Instalación local de MongoDB Community | [`01-instalacion-local`](01-instalacion-local/) |
| MongoDB en Docker | [`02-docker`](02-docker/) |
| MongoDB Atlas como servicio gestionado | [`03-atlas-cloud`](03-atlas-cloud/) |
| mongosh para explorar y automatizar MongoDB | [`04-mongosh`](04-mongosh/) |
| MongoDB Compass como cliente visual | [`05-compass`](05-compass/) |
| Importar y exportar datos | [`06-importar-exportar`](06-importar-exportar/) |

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
