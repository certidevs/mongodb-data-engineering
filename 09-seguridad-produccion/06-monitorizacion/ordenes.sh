#!/usr/bin/env bash
# Monitorización de MongoDB en producción: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Cuatro señales, en este orden ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js

# === La tienda trabajando ===

docker compose cp carga.js mongodb:/tmp/
docker compose exec mongodb mongosh brujula --quiet --file /tmp/carga.js

docker compose exec mongodb mongostat --rowcount=5 \
  -o "insert,query,update,delete,dirty,used,qrw,conn,time"

docker compose exec mongodb mongotop --rowcount=1 5

# === Una consulta lenta, en marcha ===

docker compose cp informe.js mongodb:/tmp/
docker compose exec mongodb mongosh brujula --quiet --eval \
  "db.setProfilingLevel(1, { slowms: 100 })"

docker compose exec mongodb mongosh "mongodb://localhost/brujula?appName=informe" \
  --quiet --file /tmp/informe.js

# === Lo que queda anotado ===

docker compose cp registro.js mongodb:/tmp/
docker compose exec mongodb mongosh brujula --quiet --file /tmp/registro.js

docker compose exec mongodb mongosh brujula --quiet --eval \
  'db.pedidos.createIndex({ "cliente._id": 1 })'
docker compose exec mongodb mongosh "mongodb://localhost/brujula?appName=informe" \
  --quiet --file /tmp/informe.js
docker compose exec mongodb mongosh brujula --quiet --file /tmp/registro.js

# === El profiler en nivel 2 ===

docker compose cp coste.js mongodb:/tmp/
docker compose exec mongodb mongosh brujula --quiet --file /tmp/coste.js
