({
  motor: db.serverStatus().storageEngine.name,
  cacheMaxima: db.serverStatus().wiredTiger.cache["maximum bytes configured"]
})
