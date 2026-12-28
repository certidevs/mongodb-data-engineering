db.pedidos.createIndex({ "cliente._id": "hashed" })
sh.shardAndDistributeCollection("brujula.pedidos", { "cliente._id": "hashed" }).ok
db.pedidos.getShardDistribution()
