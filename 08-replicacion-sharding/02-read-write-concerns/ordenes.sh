#!/usr/bin/env bash
# Read preferences y write concerns en MongoDB: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === El laboratorio de tres nodos ===

docker compose up -d --wait
docker compose exec mongo1 mongosh --quiet --eval 'rs.initiate({_id: "rs0", members: [
  {_id: 0, host: "mongo1:27017"},
  {_id: 1, host: "mongo2:27017"},
  {_id: 2, host: "mongo3:27017"}]})'
docker compose exec mongo1 mongosh "mongodb://mongo1,mongo2,mongo3/?replicaSet=rs0" \
  --quiet --file /datos/cargar.js

# === Un pedido confirmado que desaparece ===

docker compose pause mongo2 mongo3
docker compose exec mongo1 mongosh --quiet brujula --eval '
const pedido = { canal: "Web", total: Decimal128("49.90") }
print(db.pedidos.insertOne({ _id: 70001, ...pedido }, { writeConcern: { w: 1 } }))
try {
  db.pedidos.insertOne({ _id: 70002, ...pedido },
    { writeConcern: { w: "majority", wtimeout: 3000 } })
} catch (error) {
  print(error.message)
}
print("guardados:", db.pedidos.countDocuments({ _id: { $gte: 70000 } }))'

docker compose kill mongo2 mongo3
docker compose pause mongo1
docker compose start mongo2 mongo3
docker compose exec mongo2 mongosh --quiet \
  "mongodb://mongo1,mongo2,mongo3/brujula?replicaSet=rs0" \
  --eval 'print("nuevo primario:", db.pedidos.countDocuments({ _id: { $gte: 70000 } }))'
docker compose unpause mongo1

docker compose exec mongo1 mongosh --quiet brujula \
  --eval 'print("en mongo1:", db.pedidos.countDocuments({ _id: { $gte: 70000 } }))'
docker compose exec mongo1 sh -c 'cat /data/db/rollback/*-*/*.bson | bsondump --quiet'

# === Confirmado no es lo mismo que visible ===

docker compose run --rm python leer.py

# === Desde dónde lee cada consulta ===

docker compose run --rm python desde_donde.py
