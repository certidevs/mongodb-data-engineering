#!/usr/bin/env bash
# mongosh para explorar y automatizar MongoDB: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Abrir la base de Brújula ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js
docker compose exec mongodb mongosh brujula

# === Usarlo desde un guion ===

docker compose exec mongodb mongosh brujula --quiet --eval 'db.pedidos.countDocuments()'

docker compose exec mongodb mongosh brujula --quiet \
  --eval 'EJSON.stringify(db.productos.findOne({}, { nombre: 1, precio: 1 }))'

docker compose exec mongodb mongosh --quiet --file /datos/agotandose.js

# === Tu turno ===

docker compose exec mongodb mongosh --quiet --file /datos/agotandose.js
