import mongoose from "mongoose";
import { Pedido, uri } from "./modelos.mjs";

await mongoose.connect(uri);
const consultas = [];
mongoose.set("debug", (coleccion, metodo) => consultas.push(`${coleccion}.${metodo}`));
const pedidos = await Pedido.find().limit(50).populate("lineas.producto_id", "nombre");
console.log(pedidos.length, "pedidos con", consultas.length, "consultas:",
  consultas.join(" y "));
console.log("Primer producto:", pedidos[0].lineas[0].producto_id.nombre);
mongoose.set("debug", false);

async function medir(consulta) {
  let minimo = Infinity;
  for (let i = 0; i < 5; i++) {
    const inicio = performance.now();
    await consulta();
    minimo = Math.min(minimo, performance.now() - inicio);
  }
  return Math.round(minimo);
}
console.log("Todos los pedidos como documentos:", await medir(() => Pedido.find()), "ms");
console.log("Con lean():", await medir(() => Pedido.find().lean()), "ms");
await mongoose.disconnect();
