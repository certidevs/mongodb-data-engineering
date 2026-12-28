use admin
db.createUser({ user: "admin", pwd: passwordPrompt(), roles: ["root"] })
use brujula
db.createUser({ user: "web", pwd: passwordPrompt(), roles: ["readWrite"] })
