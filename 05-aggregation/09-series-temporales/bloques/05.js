db.runCommand({ collMod: "lecturas_temperatura", expireAfterSeconds: 90 * 24 * 60 * 60 }).ok

sleep(70000); ({ restantes: db.lecturas_temperatura.countDocuments() })
