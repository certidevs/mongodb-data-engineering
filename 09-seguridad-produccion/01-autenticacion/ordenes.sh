#!/usr/bin/env bash
# Autenticación en MongoDB: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Un servidor que no pregunta nada ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet \
  --eval "rs.initiate(); while (!db.hello().isWritablePrimary) sleep(100)"
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js

docker compose exec cliente mongosh "mongodb://mongodb:27017/brujula"

# === Los usuarios, antes de cerrar ===

docker compose exec mongodb mongosh --quiet

# === Activar la autorización ===

docker compose up -d --wait
docker compose logs mongodb | grep -o 'BadValue.*'

docker compose run --rm mongodb bash -c "openssl rand -base64 756 > /data/claves/clave &&
  chown mongodb:mongodb /data/claves/clave && chmod 400 /data/claves/clave"

docker compose up -d --wait

# === Con contraseña y en la base correcta ===

docker compose exec cliente mongosh "mongodb://mongodb:27017/brujula" \
  --quiet --eval "db.clientes.findOne()"

docker compose exec cliente mongosh "mongodb://mongodb:27017/brujula" \
  -u web -p --authenticationDatabase brujula --quiet --eval "db.productos.countDocuments()"

docker compose logs mongodb | grep -o 'UserNotFound[^,]*' | tail -n 1

# === La contraseña, fuera del código ===

uv run --env-file .env python web.py

# === Cambiarla sin parar la web ===

docker compose exec mongodb mongosh -u admin -p --authenticationDatabase admin --quiet

uv run --env-file .env.nuevo python web.py

uv run --env-file .env python web.py 2>&1 | grep -o 'pymongo.errors.OperationFailure: [^,]*'
