// Agregar por fechas y rellenar huecos
// Los bloques de la lección, en orden, para la consola de mongosh.

// === 1. Ventas por mes con $dateTrunc ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado" } },
  { $group: {
      _id: { $dateTrunc: { date: "$fecha", unit: "month" } },
      pedidos: { $count: {} },
      ventas: { $sum: "$total" }
  } },
  { $sort: { _id: 1 } },
  { $project: {
      _id: 0,
      mes: { $dateToString: { date: "$_id", format: "%Y-%m" } },
      pedidos: "$pedidos",
      ventas: "$ventas"
  } }
]).toArray()

// === 2. La zona horaria mueve el corte ===

db.aggregate([
  { $documents: [{ instante: ISODate("2025-11-30T23:30:00Z") }] },
  { $set: {
      mes_utc: { $dateToString: { date: "$instante", format: "%Y-%m" } },
      mes_madrid: { $dateToString: {
        date: "$instante", format: "%Y-%m", timezone: "Europe/Madrid"
      } }
  } }
])

function cambianDeMes(zona) {
  return db.pedidos.aggregate([
    { $match: { $expr: { $ne: [
        { $month: "$fecha" }, { $month: { date: "$fecha", timezone: zona } }
    ] } } },
    { $count: "pedidos" }
  ]).toArray()
}

cambianDeMes("Europe/Madrid")

cambianDeMes("Asia/Tokyo")

// === 3. Los meses que faltan ===

const ventas105 = [
  { $match: {
      estado: "Entregado",
      fecha: { $gte: ISODate("2024-01-01"), $lt: ISODate("2024-07-01") }
  } },
  { $unwind: "$lineas" },
  { $match: { "lineas.producto_id": 105 } },
  { $group: {
      _id: { $dateTrunc: { date: "$fecha", unit: "month" } },
      unidades: { $sum: "$lineas.unidades" }
  } },
  { $project: { _id: 0, mes: "$_id", unidades: "$unidades" } },
  { $sort: { mes: 1 } }
]

db.pedidos.aggregate(ventas105)

db.pedidos.aggregate([
  ...ventas105,
  { $densify: {
      field: "mes",
      range: {
        step: 1, unit: "month",
        bounds: [ISODate("2024-01-01"), ISODate("2024-07-01")]
      }
  } },
  { $fill: { output: { unidades: { value: 0 } } } },
  { $sort: { mes: 1 } },
  { $project: {
      mes: { $dateToString: { date: "$mes", format: "%Y-%m" } },
      unidades: "$unidades"
  } }
])

// === 4. Semanas que empiezan en lunes ===

function semanas(inicio) {
  return db.pedidos.aggregate([
    { $match: { estado: "Entregado",
        fecha: { $gte: ISODate("2024-01-01"), $lt: ISODate("2024-02-01") } } },
    { $group: {
        _id: { $dateTrunc: { date: "$fecha", unit: "week", startOfWeek: inicio } },
        pedidos: { $count: {} }
    } },
    { $sort: { _id: 1 } },
    { $project: {
        _id: 0,
        semana: { $dateToString: { date: "$_id", format: "%m-%d" } },
        pedidos: "$pedidos"
    } }
  ]).toArray()
}

semanas("sunday")

semanas("monday")

// === 5. Días entre dos fechas ===

db.pedidos.aggregate([
  { $match: { estado: "Entregado", "cliente._id": 141 } },
  { $group: { _id: "$cliente._id",
      primero: { $min: "$fecha" }, ultimo: { $max: "$fecha" } } },
  { $set: { dias: { $dateDiff: {
      startDate: "$primero", endDate: "$ultimo", unit: "day" } } } }
])

db.aggregate([
  { $documents: [
      { inicio: ISODate("2025-03-01T23:50:00Z"), fin: ISODate("2025-03-02T00:10:00Z") }
  ] },
  { $set: { dias: { $dateDiff: { startDate: "$inicio", endDate: "$fin", unit: "day" } } } }
])
