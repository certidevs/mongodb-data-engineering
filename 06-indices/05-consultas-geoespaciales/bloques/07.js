db.tiendas.insertOne({ _id: "Madrid mal", punto: punto(40.417, -3.704) })
cercanas(malaga, { _id: { $in: ["Madrid", "Madrid mal"] } })
db.tiendas.deleteOne({ _id: "Madrid mal" })
