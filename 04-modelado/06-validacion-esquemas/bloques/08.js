db.runCommand({ collMod: "productos",
  validationLevel: "strict", validationAction: "error" }).ok
db.runCommand({ collMod: "productos", prepareConstraintValidationLevel: true }).ok
db.runCommand({ collMod: "productos", validationLevel: "constraint" }).ok
