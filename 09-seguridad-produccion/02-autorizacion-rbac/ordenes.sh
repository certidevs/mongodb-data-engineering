#!/usr/bin/env bash
# Autorización y RBAC en MongoDB: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Tres cuentas para la tienda ===

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet -u admin -p --authenticationDatabase admin \
  --file /datos/cargar.js
docker compose exec mongodb mongosh brujula --quiet \
  -u admin -p --authenticationDatabase admin

# === Probar lo que no pueden hacer ===

docker compose exec mongodb mongosh brujula --quiet \
  -u web -p --authenticationDatabase brujula --file /guiones/intentos.js
docker compose exec mongodb mongosh brujula --quiet \
  -u analista -p --authenticationDatabase brujula --file /guiones/intentos.js
docker compose exec mongodb mongosh brujula --quiet \
  -u copias -p --authenticationDatabase admin --file /guiones/intentos.js

# === La analista, delante de la vista ===

docker compose exec mongodb mongosh brujula --quiet \
  -u analista -p --authenticationDatabase brujula
