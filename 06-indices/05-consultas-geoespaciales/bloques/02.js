const malaga = punto(-4.421, 36.721)
db.tiendas.find({ punto: { $near: { $geometry: malaga } } })
