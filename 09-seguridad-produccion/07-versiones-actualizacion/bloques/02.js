db.createCollection("cupones", {
  validator: { descuento: { $type: "int" } },
  validationLevel: "constraint"
})
db.adminCommand({ setFeatureCompatibilityVersion: "8.0", confirm: true })
db.cupones.drop()
db.adminCommand({ setFeatureCompatibilityVersion: "8.0", confirm: true })
