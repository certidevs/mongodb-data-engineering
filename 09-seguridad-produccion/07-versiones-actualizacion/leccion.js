// Versiones y actualización
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Activar la compatibilidad 9.0 ===

db.adminCommand({ setFeatureCompatibilityVersion: "9.0" })
db.adminCommand({ setFeatureCompatibilityVersion: "9.0", confirm: true })

// === 2. Cómo se vuelve desde la 9.0 ===

db.createCollection("cupones", {
  validator: { descuento: { $type: "int" } },
  validationLevel: "constraint"
})
db.adminCommand({ setFeatureCompatibilityVersion: "8.0", confirm: true })
db.cupones.drop()
db.adminCommand({ setFeatureCompatibilityVersion: "8.0", confirm: true })
