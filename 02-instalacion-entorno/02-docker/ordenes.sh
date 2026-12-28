#!/usr/bin/env bash
# MongoDB en Docker: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Borrar el contenedor y conservar los datos ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.notas.insertOne({ texto: "¿Sigo aquí?" })'
docker compose down
docker compose ps -a --format "table {{.Service}}\t{{.Status}}"
docker compose up -d --wait
docker compose exec mongodb mongosh brujula --quiet --eval 'db.notas.findOne()'
docker compose exec mongodb mongosh brujula --quiet --eval 'db.pedidos.countDocuments()'

# === down -v borra los datos ===

docker compose down -v
docker compose up -d --wait
docker compose exec mongodb mongosh brujula --quiet --eval 'db.notas.findOne()'
docker compose exec mongodb mongosh brujula --quiet --eval 'db.pedidos.countDocuments()'

# === Un nodo suelto no admite transacciones ===

docker compose down
docker compose -f suelto.yaml up -d --wait
docker compose -f suelto.yaml exec suelto mongosh --quiet --file /datos/transaccion.js

# === Un replica set de un nodo ===

docker compose -f suelto.yaml up -d --wait
docker compose -f suelto.yaml exec suelto mongosh --quiet \
  --eval 'rs.initiate({ _id: "rs0", members: [{ _id: 0, host: "localhost:27017" }] }).ok'
docker compose -f suelto.yaml exec suelto mongosh --quiet --eval 'db.hello().isWritablePrimary'
docker compose -f suelto.yaml exec suelto mongosh --quiet --file /datos/transaccion.js

# === La contraseña solo se crea una vez ===

docker compose -f suelto.yaml down
echo "CLAVE=primera" > .env
docker compose -f clave.yaml up -d --wait
echo "CLAVE=segunda" > .env
docker compose -f clave.yaml up -d --wait
docker compose -f clave.yaml exec privado mongosh --quiet -u admin -p segunda \
  --authenticationDatabase admin --eval 'db.runCommand({ ping: 1 }).ok'
docker compose -f clave.yaml exec privado mongosh --quiet -u admin -p primera \
  --authenticationDatabase admin --eval 'db.runCommand({ ping: 1 }).ok'

docker compose -f clave.yaml exec privado mongosh --quiet -u admin -p primera \
  --authenticationDatabase admin admin --eval 'db.changeUserPassword("admin", "segunda")'

# === Tu turno ===

docker compose -f suelto.yaml up -d --wait
docker compose -f suelto.yaml exec suelto mongosh brujula --quiet \
  --eval 'db.notas.insertOne({ texto: "Sigo aquí" })'
docker compose -f suelto.yaml down
docker compose -f suelto.yaml up -d --wait
docker compose -f suelto.yaml exec suelto mongosh brujula --quiet --eval 'db.notas.countDocuments()'
