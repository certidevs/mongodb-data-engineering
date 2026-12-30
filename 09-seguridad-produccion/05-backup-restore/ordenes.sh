#!/usr/bin/env bash
# Copias de seguridad y restauración: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.
# No están `uv init` ni `uv add`: el entorno ya lo has preparado con `uv sync`.

# === La copia de anoche ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.pedidos.createIndex({ "cliente._id": 1, fecha: -1 })'
mkdir copias
docker compose exec -T mongodb mongodump --db brujula --gzip --archive \
  > copias/anoche.archive.gz

# === El desastre ===

docker compose exec mongodb mongosh brujula --quiet

# === Restaurar al lado y comparar ===

docker compose exec -T mongodb mongorestore --gzip --archive \
  --nsFrom "brujula.*" --nsTo "recuperacion.*" < copias/anoche.archive.gz

# === Una copia que no se ha restaurado no cuenta ===

uv run python comprobar_copia.py

# === Una base que no para de escribir ===

docker compose exec mongodb mongosh brujula --quiet --eval \
  'for (let i = 0; i < 6000; i++) { db.visitas.insertOne({ n: i }); sleep(10) }'

docker compose exec -T mongodb mongodump --oplog --db brujula --gzip --archive > /dev/null
docker compose exec -T mongodb mongodump --oplog --gzip --archive \
  > copias/completa.archive.gz
