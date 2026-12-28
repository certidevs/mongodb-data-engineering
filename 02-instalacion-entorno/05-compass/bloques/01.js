// Filter
{ estado: "Devuelto", canal: "Web", total: { $gte: 300 } }
// Project
{ _id: 0, fecha: 1, "cliente.ciudad": 1, total: 1 }
// Sort
{ total: -1 }
// Limit
3
