import { setTimeout as esperar } from "node:timers/promises";
import { MongoClient } from "mongodb";
import { uri } from "./uri.mjs";

const observador = new MongoClient(uri);
const abiertas = async () =>
  (await observador.db("admin").command({ serverStatus: 1 })).connections.current;
const antes = await abiertas();

async function medir(peticion) {
  const tiempos = [];
  for (let i = 0; i < 20; i++) {
    const inicio = performance.now();
    await peticion();
    tiempos.push(performance.now() - inicio);
  }
  return Math.round(tiempos.sort((a, b) => a - b)[10]); // la mediana
}

// Un cliente por petición: lo que no hay que hacer
const clientes = [];
let ms = await medir(async () => {
  const cliente = new MongoClient(uri);
  clientes.push(cliente);
  await cliente.db("brujula").collection("productos").findOne({ _id: 101 });
});
console.log(`Cliente por petición: ${(await abiertas()) - antes} conexiones más, ${ms} ms`);
await Promise.all(clientes.map((c) => c.close()));
await esperar(2000);

// Un cliente para todo el proceso
const unico = new MongoClient(uri);
const productos = unico.db("brujula").collection("productos");
await productos.findOne({ _id: 101 }); // la primera abre la conexión
ms = await medir(() => productos.findOne({ _id: 101 }));
console.log(`Cliente compartido:   ${(await abiertas()) - antes} conexiones más, ${ms} ms`);
await unico.close();
await observador.close();
