import { cliente, db } from "./db.mjs";
import { estado, pedido } from "./tienda.mjs";

function caida() {
  throw new Error("se cae el programa antes de guardar el pedido");
}

console.log("Antes:", await estado(db));
try {
  await db.collection("productos")
    .updateOne({ _id: 101, stock: { $gte: 1 } }, { $inc: { stock: -1 } });
  caida();
  await db.collection("pedidos").insertOne(pedido("Ana"));
} catch (error) {
  console.log("Error:", error.message);
}
console.log("Después:", await estado(db));
await cliente.close();
