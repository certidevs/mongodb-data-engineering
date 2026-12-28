import { cliente, db } from "./db.mjs";

const pedidos = db.collection("pedidos");

const anterior = await pedidos.findOneAndUpdate(
  { estado: "Pendiente" },
  { $set: { estado: "Pagado" } },
);
console.log("Sin opciones devuelve:", anterior?.estado ?? null);

const posterior = await pedidos.findOneAndUpdate(
  { estado: "Pagado" },
  { $set: { estado: "Enviado" } },
  { returnDocument: "after" },
);
console.log("Con returnDocument after:", posterior?.estado ?? null);
await cliente.close();
