db.createUser({ user: "web", pwd: passwordPrompt(), roles: ["readWrite"] })
db.getSiblingDB("admin").createUser(
  { user: "copias", pwd: passwordPrompt(), roles: ["backup"] })
