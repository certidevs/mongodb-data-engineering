import mongoose from "mongoose";
import { Producto, uri } from "./modelos.mjs";

await mongoose.connect(uri);
try {
  await new Producto({ _id: 900, nombre: "  ", stock: -1 }).validate();
} catch (error) {
  console.log(error.name);
  for (const [campo, fallo] of Object.entries(error.errors)) {
    console.log(`  ${campo}: ${fallo.message}`);
  }
}
await mongoose.disconnect();
