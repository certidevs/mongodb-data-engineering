db.adminCommand({ fsync: 1 }).ok
({ bytes: db.pedidos.totalIndexSize() })
