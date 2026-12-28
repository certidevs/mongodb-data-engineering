({ proceso: db.serverStatus().process })
db.getSiblingDB("admin").aggregate([
  { $currentOp: { allUsers: false, idleConnections: true } },
  { $match: { "clientMetadata.driver.name": /mongosh|nodejs/ } },
  { $project: { _id: 0, driver: "$clientMetadata.driver" } }
]).toArray()
const h = db.hello();
({ setName: h.setName,
  isWritablePrimary: h.isWritablePrimary, hosts: h.hosts })
