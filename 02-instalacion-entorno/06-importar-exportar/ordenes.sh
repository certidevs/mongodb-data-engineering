#!/usr/bin/env bash
# Órdenes de la lección `tutorial-mongodb-importar-exportar`: Importar y exportar datos.
# Se ejecutan en orden, desde la carpeta que trae
# `brujula-mongodb.zip`, con Docker arrancado.

docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js


docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --file /datos/productos.csv


docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --file /datos/productos.csv
docker compose exec mongodb mongosh brujula --quiet --eval 'db.catalogo.countDocuments()'


docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --file /datos/productos.csv \
  --drop --mode upsert --upsertFields producto_id
docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --file /datos/productos.csv \
  --mode upsert --upsertFields producto_id
docker compose exec mongodb mongosh brujula --quiet --eval 'db.catalogo.countDocuments()'
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.catalogo.aggregate([{ $group: { _id: { $type: "$precio" }, n: { $sum: 1 } } }])'


docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --columnsHaveTypes --file /datos/productos_tipos.csv \
  --mode upsert --upsertFields producto_id
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.catalogo.findOne({ producto_id: 101 }, { _id: 0 })'


docker compose exec mongodb mongoimport --db brujula --collection excel \
  --type csv --headerline --file /datos/excel.csv
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.excel.findOne({}, { _id: 0 })'


docker compose exec mongodb mongoimport --db brujula --collection copia \
  --file /datos/productos.json
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.copia.aggregate([{ $group: { _id: { $type: "$precio" }, n: { $sum: 1 } } }])'


docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.catalogo.updateOne({ producto_id: 101 }, { $set: { stock: 15 } }).modifiedCount'
docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --columnsHaveTypes --file /datos/productos_tipos.csv \
  --mode merge --upsertFields producto_id
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.catalogo.findOne({ producto_id: 101 }, { _id: 0 })'
docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --columnsHaveTypes --file /datos/productos_tipos.csv \
  --mode upsert --upsertFields producto_id
docker compose exec mongodb mongosh brujula --quiet \
  --eval 'db.catalogo.findOne({ producto_id: 101 }, { _id: 0 })'


docker compose exec -T mongodb mongoexport --quiet --db brujula --collection catalogo \
  --query '{"producto_id":101}'
docker compose exec -T mongodb mongoexport --quiet --db brujula --collection catalogo \
  --type csv --fields producto_id,precio,coste --query '{"producto_id":101}'


docker compose exec mongodb mongoimport --db brujula --collection catalogo \
  --type csv --headerline --columnsHaveTypes --file /datos/productos_tipos.csv \
  --mode merge --upsertFields producto_id
docker compose exec mongodb mongosh brujula --quiet --eval 'db.catalogo.countDocuments()'

