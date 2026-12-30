#!/usr/bin/env bash
# TLS, cifrado en reposo y auditoría en MongoDB: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.
# No están `uv init` ni `uv add`: el entorno ya lo has preparado con `uv sync`.

# === Lo que ve quien escucha la red ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js

uv run python espia.py

# === Un certificado de pruebas y requireTLS ===

docker compose run --rm mongodb bash /guiones/generar.sh

docker compose up -d --wait
uv run python espia.py --tls

# === Quién entra y quién no ===

docker compose exec mongodb mongosh brujula --quiet --eval "db.productos.countDocuments()"
docker compose exec mongodb mongosh brujula --quiet --tls \
  --eval "db.productos.countDocuments()"
docker compose exec mongodb mongosh brujula --quiet --tls --tlsCAFile /certs/ca.pem \
  --eval "db.productos.countDocuments()"
docker compose exec mongodb sh -c 'mongosh brujula --quiet --tls --tlsCAFile /certs/ca.pem \
  --host $(hostname -i) --eval "db.productos.countDocuments()"'
docker compose exec mongodb mongosh brujula --quiet --tls --tlsAllowInvalidCertificates \
  --eval "db.productos.countDocuments()"

# === Quien se lleva el disco ===

docker compose stop mongodb
docker compose run --rm mongodb bash /guiones/ladron.sh
docker compose start mongodb

# === Quién hizo qué: la auditoría ===

docker compose exec mongodb mongod --enableEncryption
docker compose exec mongodb mongod --auditDestination console

# === Tu turno ===

docker compose exec mongodb openssl req -quiet -x509 -newkey rsa:2048 -noenc -days 30 \
  -keyout /tmp/otra.key -out /tmp/otra.pem -subj "/CN=Otra autoridad"
docker compose exec mongodb mongosh brujula --tls --tlsCAFile /tmp/otra.pem
