import { ObjectId } from "mongodb";
import { cliente, db } from "./db.mjs";

const texto = process.argv[2];
if (!ObjectId.isValid(texto)) {
  console.log(`${texto}: no es un identificador de pedido`);
} else {
  const pedido = await db.collection("pedidos").findOne({ _id: new ObjectId(texto) });
  console.log(pedido ? pedido.estado : "No existe ese pedido");
}
await cliente.close();
