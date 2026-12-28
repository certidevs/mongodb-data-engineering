db.createRole({
  role: "lectorVentas",
  privileges: [{ resource: { db: "brujula", collection: "ventas" }, actions: ["find"] }],
  roles: []
})
db.createUser({ user: "analista", pwd: passwordPrompt(), roles: ["lectorVentas"] })
