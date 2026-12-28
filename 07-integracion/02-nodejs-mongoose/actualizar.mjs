import mongoose from "mongoose";
import { Producto, uri } from "./modelos.mjs";

await mongoose.connect(uri);
await Producto.updateOne({ _id: 101 }, { stock: -5 });
const guardado = await Producto.findById(101).lean();
console.log("Sin runValidators, stock guardado:", guardado.stock);

await Producto.updateOne({ _id: 101 }, { stock: 15 });
try {
  await Producto.updateOne({ _id: 101 }, { stock: -5 }, { runValidators: true });
} catch (error) {
  console.log("Con runValidators:", error.message);
}
await mongoose.disconnect();
