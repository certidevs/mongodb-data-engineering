#!/usr/bin/env bash
# Cifrado de campos en el cliente: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.
# No están `uv init` ni `uv add`: el entorno ya lo has preparado con `uv sync`.

# === Cifrar antes de enviar ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js

# === La clave maestra y la clave de datos ===

uv run python guardar.py
docker compose exec mongodb mongosh brujula --quiet --eval \
  'db.clientes.find({ telefono: { $exists: true } }, { _id: 0, nombre: 1, telefono: 1 })'

docker compose exec mongodb mongosh encryption --quiet --eval \
  'db.getCollection("__keyVault").findOne()'

# === Buscar y descifrar ===

uv run python leer.py

# === Perder la clave es perder el dato ===

rm clave_maestra.bin
uv run python leer.py 2>&1 | tail -n 1
