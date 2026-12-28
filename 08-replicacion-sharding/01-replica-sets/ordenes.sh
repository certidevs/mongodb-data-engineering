#!/usr/bin/env bash
# Replica sets en MongoDB: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Tres nodos en tu ordenador ===

docker compose up -d --wait
docker compose exec mongo1 mongosh --quiet --eval 'rs.initiate({_id: "rs0", members: [
  {_id: 0, host: "mongo1:27017"},
  {_id: 1, host: "mongo2:27017"},
  {_id: 2, host: "mongo3:27017"}]})'
docker compose exec mongo1 mongosh "mongodb://mongo1,mongo2,mongo3/?replicaSet=rs0" \
  --quiet --file /datos/cargar.js

# === Matar al primario mientras entran pedidos ===

docker compose kill mongo1

# === El nodo caído vuelve y se pone al día ===

docker compose start mongo1
docker compose exec mongo1 mongosh brujula

# === Dos nodos caídos: se lee y no se escribe ===

docker compose kill mongo2 mongo3
docker compose exec mongo1 mongosh brujula

# === Una réplica no es una copia de seguridad ===

docker compose run --rm python en_cada_nodo.py
