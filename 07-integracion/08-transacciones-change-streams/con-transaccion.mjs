import { cliente, db } from "./db.mjs";
import { estado, pedido } from "./tienda.mjs";

async function comprar(cortar) {
  await cliente.withSession((session) =>
    session.withTransaction(async () => {
      await db.collection("productos").updateOne(
        { _id: 101, stock: { $gte: 1 } }, { $inc: { stock: -1 } }, { session });
      if (cortar) throw new Error("se cae el programa antes de guardar el pedido");
      await db.collection("pedidos").insertOne(pedido("Ana"), { session });
    }));
}

console.log("Antes:", await estado(db));
try {
  await comprar(true);
} catch (error) {
  console.log("Error:", error.message);
}
console.log("Tras el error:", await estado(db));
await comprar(false);
console.log("Compra sin fallos:", await estado(db));
await cliente.close();
