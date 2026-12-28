db.pedidos.aggregate([
  { $setWindowFields: {
      output: { anterior: { $shift: { output: "$total", by: -1 } } }
  } }
])
