db.adminCommand({ listShards: 1 }).shards.map(({ _id, host }) => ({ _id, host }))
sh.isConfigShardEnabled()
