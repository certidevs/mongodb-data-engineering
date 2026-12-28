// Autenticación en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Un servidor que no pregunta nada ===

db.clientes.find({ email: { $ne: null } }, { _id: 0, nombre: 1, email: 1 }).limit(3)

// === 2. Los usuarios, antes de cerrar ===

use admin
db.createUser({ user: "admin", pwd: passwordPrompt(), roles: ["root"] })
use brujula
db.createUser({ user: "web", pwd: passwordPrompt(), roles: ["readWrite"] })

db.getSiblingDB("admin").system.users.findOne({ user: "web" }).credentials["SCRAM-SHA-256"]

// === 3. Cambiarla sin parar la web ===

use brujula
db.createUser({ user: "web2", pwd: passwordPrompt(), roles: ["readWrite"] })
