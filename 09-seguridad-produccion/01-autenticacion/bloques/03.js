db.getSiblingDB("admin").system.users.findOne({ user: "web" }).credentials["SCRAM-SHA-256"]
