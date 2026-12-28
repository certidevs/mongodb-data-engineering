const pagina = 2
const porPagina = 3

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $sort: { fecha: -1, _id: 1 } },
  { $skip: (pagina - 1) * porPagina },
  { $limit: porPagina },
  { $project: { fecha: 1, canal: 1, total: 1 } }
])
