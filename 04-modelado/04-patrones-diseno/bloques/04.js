db.productos.updateOne({ _id: 101 }, [
  { $set: {
    "valoracion.suma": { $add: ["$valoracion.suma", 5] },
    "valoracion.total": { $add: ["$valoracion.total", 1] }
  } },
  { $set: { "valoracion.media": { $divide: ["$valoracion.suma", "$valoracion.total"] } } }
])
