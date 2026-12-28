const copia = db.getSiblingDB("recuperacion")
db.pedidos.countDocuments()
copia.pedidos.countDocuments()
copia.pedidos.getIndexes().map((indice) => indice.name)
