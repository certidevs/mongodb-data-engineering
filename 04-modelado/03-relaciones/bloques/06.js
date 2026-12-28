db.productos.updateMany({}, { $pull: { rutas: "aneto" } })
db.recomendaciones.deleteMany({ ruta_id: "aneto" })
