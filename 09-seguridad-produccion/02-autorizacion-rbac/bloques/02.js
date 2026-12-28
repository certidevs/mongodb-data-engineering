db.createView("ventas", "pedidos", [
  { $lookup: { from: "clientes", localField: "cliente._id",
               foreignField: "_id", as: "ficha" } },
  { $project: { fecha: 1, canal: 1, estado: 1, total: 1, ciudad: "$cliente.ciudad",
                captacion: { $first: "$ficha.captacion" } } }
])
