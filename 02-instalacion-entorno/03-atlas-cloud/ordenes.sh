#!/usr/bin/env bash
# MongoDB Atlas como servicio gestionado: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Cargar Brújula en la nube ===

docker compose exec mongodb mongosh \
  "mongodb+srv://brujula@brujula.xxxxx.mongodb.net/brujula" \
  --file /datos/cargar.js

docker compose exec mongodb mongosh --quiet --file /datos/cargar.js

# === La contraseña dentro de la cadena ===

docker compose exec mongodb mongosh --quiet \
  "mongodb+srv://brujula:clave#2026@brujula.ejemplo.mongodb.net/"
docker compose exec mongodb mongosh --nodb --quiet \
  --eval 'encodeURIComponent("clave#2026")'
docker compose exec mongodb mongosh --quiet \
  "mongodb+srv://brujula:clave%232026@brujula.ejemplo.mongodb.net/"

# === Cuando no conecta ===

docker run --rm --add-host brujula.ejemplo.mongodb.net:10.255.255.1 mongo:9.0 \
  mongosh --quiet "mongodb://brujula.ejemplo.mongodb.net/?serverSelectionTimeoutMS=3000"

# === Lo mismo con la Atlas CLI ===

atlas auth login
atlas clusters create brujula --provider AWS --region EU_WEST_1 --tier M0
atlas dbusers create --username brujula --role readWrite@brujula
atlas accessLists create --currentIp
atlas clusters connectionStrings describe brujula

# === Tu turno ===

docker compose exec mongodb mongosh --nodb --quiet --eval 'encodeURIComponent("p@ss/1")'
