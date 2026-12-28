import { MongoServerError } from "mongodb";
import { cliente, db } from "./db.mjs";

try {
  await db.collection("pedidos").insertOne({ _id: 50001 });
} catch (error) {
  if (error instanceof MongoServerError && error.code === 11000) {
    console.log("Clave repetida (11000): ese pedido ya existe");
  } else {
    throw error;
  }
} finally {
  await cliente.close();
}
