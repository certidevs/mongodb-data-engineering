new Set(db.resenas.find().toArray().flatMap(r => Object.keys(r))).size
