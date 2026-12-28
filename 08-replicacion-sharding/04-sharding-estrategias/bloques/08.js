db.adminCommand({ startShardDraining: "sh1" }).ok
const estado = () => db.adminCommand({ shardDrainingStatus: "sh1" }).state
estado()
while (estado() !== "drainingComplete") sleep(1000); print("sh1", "vacío")
db.adminCommand({ commitShardRemoval: "sh1" }).ok
db.adminCommand({ listShards: 1 }).shards.map((s) => s._id)
