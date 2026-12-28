import mongoose from "mongoose";
import { uri } from "./modelos.mjs";

await mongoose.connect(uri);
const esquema = new mongoose.Schema({ nombre: String });
esquema.pre("save", function normalizar(next) {
  this.nombre = this.nombre.trim();
  next();
});
const Antiguo = mongoose.model("Antiguo", esquema);
try {
  await new Antiguo({ nombre: " Botas " }).save();
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}
await mongoose.disconnect();
