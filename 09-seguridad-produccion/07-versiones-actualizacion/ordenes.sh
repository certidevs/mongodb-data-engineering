#!/usr/bin/env bash
# Versiones y actualización: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === El laboratorio: la tienda en 8.0 ===

cd versiones
docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js
docker compose exec mongodb mongosh --quiet --file /guiones/estado.js
docker compose exec -T mongodb mongodump --db brujula --gzip --archive \
  > copia-8.0.archive.gz

# === Binarios nuevos, compatibilidad antigua ===

VERSION=9.0 docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /guiones/estado.js

VERSION=8.0 docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /guiones/estado.js

# === Activar la compatibilidad 9.0 ===

VERSION=9.0 docker compose up -d --wait
docker compose exec mongodb mongosh brujula --quiet

VERSION=8.0 docker compose up -d --wait
docker compose logs mongodb \
  | grep -o "Invalid feature compatibility version value.*'8\.0'" | tail -n 1

# === Cómo se vuelve desde la 9.0 ===

VERSION=9.0 docker compose up -d --wait
docker compose exec mongodb mongosh brujula --quiet

VERSION=8.0 docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /guiones/estado.js

# === No se saltan versiones ===

docker compose down -v
VERSION=7.0 docker compose up -d --wait
VERSION=9.0 docker compose up -d --wait
docker compose logs mongodb \
  | grep -o "Invalid feature compatibility version value.*'8\.0'" | tail -n 1
