const lineas = db.adminCommand({ getLog: "global" }).log.map((linea) => JSON.parse(linea))
const lentas = lineas.filter((l) => l.msg === "Slow query" && l.attr.appName === "informe"
  && l.attr.command?.aggregate === "pedidos")
const resumen = (ms, documentos, error) =>
  `${ms} ms, ${error ?? `${documentos} documentos examinados`}`

print("En el registro:")
lentas.forEach(({ attr }) =>
  print(resumen(attr.durationMillis, attr.docsExamined, attr.errName)))
print("En el profiler:")
db.system.profile.find({ appName: "informe" }).sort({ ts: 1 }).forEach((op) =>
  print(resumen(op.millis, op.docsExamined, op.errName)))
