db.carritos.drop()
db.carritos.insertMany([
  { _id: 1, cliente_id: 23, actualizado: new Date(Date.now() - 2 * 86400000) },
  { _id: 2, cliente_id: 67, actualizado: new Date() }
])
db.carritos.createIndex({ actualizado: 1 }, { expireAfterSeconds: 86400 })
sleep(70000)
db.carritos.find()
