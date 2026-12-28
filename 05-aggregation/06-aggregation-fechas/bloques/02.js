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
