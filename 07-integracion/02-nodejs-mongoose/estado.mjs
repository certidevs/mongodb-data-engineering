import mongoose from "mongoose";
import { Pedido, uri } from "./modelos.mjs";

await mongoose.connect(uri);
const antes = await Pedido.findOneAndUpdate({ _id: 50001 }, { estado: "Devuelto" });
console.log("Sin opciones:", antes.estado);
const despues = await Pedido.findOneAndUpdate(
  { _id: 50001 },
  { estado: "Cancelado" },
  { returnDocument: "after" },
);
console.log("returnDocument after:", despues.estado);
await mongoose.disconnect();
