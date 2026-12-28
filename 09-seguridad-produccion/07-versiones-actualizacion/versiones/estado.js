const { featureCompatibilityVersion } =
  db.adminCommand({ getParameter: 1, featureCompatibilityVersion: 1 })
const pedidos = db.getSiblingDB("brujula").pedidos.countDocuments()

print(`MongoDB ${db.version()}, compatibilidad ${featureCompatibilityVersion.version}`)
print(`Pedidos: ${pedidos}`)
