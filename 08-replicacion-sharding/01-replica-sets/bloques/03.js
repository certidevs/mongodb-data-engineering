use local
db.oplog.rs.find(
  { ns: "brujula.pedidos", op: "i" },
  { _id: 0, op: 1, ns: 1, o: 1, ts: 1 }
).sort({ $natural: -1 }).limit(1)
rs.printReplicationInfo()
