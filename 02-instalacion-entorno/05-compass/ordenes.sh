#!/usr/bin/env bash
# MongoDB Compass como cliente visual: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === Filtrar pedidos ===

docker compose exec mongodb mongosh brujula --quiet --eval '
  const f = { estado: "Devuelto", canal: "Web", total: { $gte: 300 } }
  print(db.pedidos.countDocuments(f))
  db.pedidos.find(f, { _id: 0, fecha: 1, "cliente.ciudad": 1, total: 1 })
    .sort({ total: -1 })
    .limit(3)'

# === Ver qué campos tienen los productos ===

docker compose exec mongodb mongosh brujula --quiet --eval '
  const campos = [
    { $project: { campo: { $objectToArray: "$caracteristicas" } } },
    { $unwind: "$campo" },
    { $group: { _id: "$campo.k", productos: { $sum: 1 } } }
  ]
  const mas = campos.concat({ $sort: { productos: -1, _id: 1 } }, { $limit: 5 })
  printjson(db.productos.aggregate(mas).toArray())
  printjson(db.productos.aggregate(campos.concat({ $count: "nombres" })).toArray())'

# === El esquema sale de una muestra ===

docker compose exec mongodb mongosh brujula --quiet --eval '
  const porEstado = { $group: { _id: "$estado", n: { $sum: 1 } } }
  const orden = { $sort: { _id: 1 } }
  print("Muestra")
  printjson(db.pedidos.aggregate([{ $sample: { size: 1000 } }, porEstado, orden]).toArray())
  print("Colección entera")
  printjson(db.pedidos.aggregate([porEstado, orden]).toArray())'

# === Construir una agregación por etapas ===

docker compose exec mongodb mongosh brujula --quiet --eval '
  db.pedidos.aggregate([
    { $match: { estado: "Entregado" } },
    { $group: { _id: "$cliente.ciudad", ventas: { $sum: "$total" } } },
    { $sort: { ventas: -1 } },
    { $limit: 5 }
  ])'
