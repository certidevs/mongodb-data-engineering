#!/bin/bash
# Otro mongod sobre los mismos ficheros, como haría quien se lleva el disco.
gosu mongodb mongod --dbpath /data/db --fork --logpath /tmp/mongod.log > /dev/null
mongosh brujula --quiet \
  --eval "db.clientes.find({}, { _id: 0, nombre: 1, email: 1 }).limit(3)"
gosu mongodb mongod --dbpath /data/db --shutdown > /dev/null
