import { setTimeout as esperar } from "node:timers/promises";
import { cliente, db } from "./db.mjs";
import { estado, pedido } from "./tienda.mjs";

const productos = db.collection("productos");
await productos.updateOne({ _id: 101 }, { $set: { stock: 1 } });
console.log("Antes:", await estado(db));

async function comprar(comprador, alReservar = async () => {}) {
  let intentos = 0;
  try {
    await cliente.withSession((session) =>
      session.withTransaction(async () => {
        intentos += 1;
        const { modifiedCount } = await productos
          .updateOne({ _id: 101, stock: { $gte: 1 } }, { $inc: { stock: -1 } }, { session })
          .catch((error) => {
            if (intentos === 1) console.log(`${comprador}: ${error.codeName}, se repite`);
            throw error;
          });
        if (modifiedCount === 0) throw new Error("sin stock");
        await alReservar();
        await db.collection("pedidos").insertOne(pedido(comprador), { session });
      }));
    console.log(`${comprador}: comprado en el intento ${intentos}`);
  } catch (error) {
    console.log(`${comprador}: ${error.message} en el intento ${intentos}`);
  }
}

let luis;
await comprar("Ana", async () => {
  luis = comprar("Luis"); // llega mientras Ana todavía está pagando
  await esperar(200);
});
await luis;
console.log("Después:", await estado(db));
await cliente.close();
