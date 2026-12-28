#!/usr/bin/env bash
# Sharding en MongoDB: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Un clúster en tu ordenador ===

docker compose up -d --wait cfg sh1
docker compose exec cfg mongosh --quiet --eval \
  'rs.initiate({_id: "cfg", configsvr: true, members: [{_id: 0, host: "cfg:27017"}]})'
docker compose exec sh1 mongosh --quiet --eval \
  'rs.initiate({_id: "sh1", members: [{_id: 0, host: "sh1:27017"}]})'
docker compose up -d --wait mongos
docker compose exec mongos mongosh --quiet --eval '
  db.adminCommand({ transitionFromDedicatedConfigServer: 1 })
  sh.addShard("sh1/sh1:27017")
  sh.enableSharding("brujula", "config")'
docker compose exec mongos mongosh --quiet --file /datos/cargar.js

docker compose exec mongos mongosh brujula
