# Módulo 08. Réplicas y sharding

| Lección | Carpeta |
|---|---|
| Replica sets en MongoDB | [`01-replica-sets`](01-replica-sets/) |
| Read preferences y write concerns en MongoDB | [`02-read-write-concerns`](02-read-write-concerns/) |
| Sharding en MongoDB | [`03-sharding`](03-sharding/) |
| Estrategias de shard key y escalado en MongoDB | [`04-sharding-estrategias`](04-sharding-estrategias/) |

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
