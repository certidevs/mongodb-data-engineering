import { cliente, db } from "./db.mjs";

const pedidos = db.collection("pedidos");

const ultimos = pedidos
  .find({}, { projection: { _id: 0, estado: 1, total: 1 } })
  .sort({ fecha: -1 })
  .limit(3);
for await (const pedido of ultimos) {
  console.log(pedido.estado, pedido.total.toString());
}

const porCanal = await pedidos.aggregate([
  { $group: { _id: "$canal", pedidos: { $sum: 1 }, importe: { $sum: "$total" } } },
  { $sort: { pedidos: -1 } },
]).toArray();
for (const canal of porCanal) {
  console.log(canal._id, canal.pedidos, canal.importe.toString());
}
await cliente.close();
