import { cliente, db } from "./db.mjs";

const productos = db.collection("productos");
const recibido = JSON.parse(process.argv[2]); // lo que manda la web

const sinComprobar = await productos.countDocuments({ nombre: recibido });
console.log("Tal cual, productos encontrados:", sinComprobar);

if (typeof recibido !== "string") {
  console.log("Comprobado: rechazado, el nombre tiene que ser un texto");
} else {
  const encontrados = await productos.countDocuments({ nombre: recibido });
  console.log("Comprobado, productos encontrados:", encontrados);
}
await cliente.close();
