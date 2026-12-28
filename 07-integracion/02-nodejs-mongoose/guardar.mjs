import mongoose from "mongoose";
import { Pedido, Producto, uri } from "./modelos.mjs";

await mongoose.connect(uri);
const botas = await Producto.findById(101);
const pedido = new Pedido({
  _id: 56274,
  fecha: new Date(),
  canal: "Web",
  estado: "Pendiente",
  cliente: { _id: 1, nombre: "Diego Marín", ciudad: "Zaragoza" },
  lineas: [{ producto_id: botas._id, nombre: botas.nombre, unidades: 2,
             precio: botas.precio, descuento: 0.1 }],
  total: "0.01",
});
await pedido.save();
console.log("Total guardado:", pedido.total.toString());
await mongoose.disconnect();
