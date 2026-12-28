const fieles = db.pedidos.aggregate([
  { $lookup: {
      from: "pedidos",
      let: { cliente: "$cliente._id" },
      pipeline: [
        { $match: { $expr: { $eq: ["$cliente._id", "$$cliente"] } } },
        { $count: "n" }
      ],
      as: "historial"
  } },
  { $group: { _id: "$cliente._id", nombre: { $first: "$cliente.nombre" },
              pedidos: { $first: { $first: "$historial.n" } } } },
  { $sort: { pedidos: -1 } },
  { $limit: 3 }
]).toArray()
printjson(fieles)
