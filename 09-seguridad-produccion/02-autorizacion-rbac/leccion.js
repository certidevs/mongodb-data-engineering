// Autorización y RBAC en MongoDB
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Tres cuentas para la tienda ===

db.createUser({ user: "web", pwd: passwordPrompt(), roles: ["readWrite"] })
db.getSiblingDB("admin").createUser(
  { user: "copias", pwd: passwordPrompt(), roles: ["backup"] })

// === 2. Una vista que no enseña los correos ===

db.createView("ventas", "pedidos", [
  { $lookup: { from: "clientes", localField: "cliente._id",
               foreignField: "_id", as: "ficha" } },
  { $project: { fecha: 1, canal: 1, estado: 1, total: 1, ciudad: "$cliente.ciudad",
                captacion: { $first: "$ficha.captacion" } } }
])

db.createRole({
  role: "lectorVentas",
  privileges: [{ resource: { db: "brujula", collection: "ventas" }, actions: ["find"] }],
  roles: []
})
db.createUser({ user: "analista", pwd: passwordPrompt(), roles: ["lectorVentas"] })

// === 3. Probar lo que no pueden hacer ===

db.getRole("readWrite", { showPrivileges: true }).privileges[0].actions

// === 4. La analista, delante de la vista ===

db.ventas.aggregate([
  { $match: { estado: { $ne: "Cancelado" } } },
  { $group: { _id: "$canal", pedidos: { $sum: 1 }, total: { $sum: "$total" } } },
  { $sort: { total: -1 } }
])
db.clientes.findOne()

// === 5. Ver los permisos y quitarlos ===

db.getUser("analista", { showPrivileges: true }).inheritedPrivileges
db.revokeRolesFromUser("analista", ["lectorVentas"])
db.getUser("analista", { showPrivileges: true }).inheritedPrivileges
