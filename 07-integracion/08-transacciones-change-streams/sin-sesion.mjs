import { cliente, db } from "./db.mjs";
import { estado, pedido } from "./tienda.mjs";

console.log("Antes:", await estado(db));
try {
  await cliente.withSession((session) =>
    session.withTransaction(async () => {
      await db.collection("productos").updateOne(
        { _id: 101, stock: { $gte: 1 } }, { $inc: { stock: -1 } }, { session });
      await db.collection("pedidos").insertOne(pedido("Ana")); // falta { session }
      throw new Error("el cobro falla");
    }));
} catch (error) {
  console.log("Error:", error.message);
}
console.log("Después:", await estado(db));
await cliente.close();
