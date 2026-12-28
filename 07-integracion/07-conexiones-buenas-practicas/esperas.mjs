import { MongoClient } from "mongodb";
import { uri } from "./uri.mjs";

// Diez productos y 100 ms de JavaScript en cada uno: alrededor de un segundo
const lenta = {
  _id: { $lte: 110 },
  $where: "var fin = Date.now() + 100; while (Date.now() < fin) {} return true",
};

async function probar(limite, opciones, consulta, direccion = uri) {
  const cliente = new MongoClient(direccion, opciones);
  const productos = cliente.db("brujula").collection("productos");
  let inicio = performance.now();
  try {
    if (direccion === uri) {
      await productos.findOne({ _id: 101 }); // abre la conexión antes de medir
      inicio = performance.now();
    }
    await consulta(productos);
    console.log(`${limite}: sin error a los ${Math.round(performance.now() - inicio)} ms`);
  } catch (error) {
    const fallo = [error.name, error.codeName].filter(Boolean).join(" ");
    console.log(`${limite}: ${fallo} a los ${Math.round(performance.now() - inicio)} ms`);
  } finally {
    await cliente.close();
  }
}

await probar("serverSelectionTimeoutMS", { serverSelectionTimeoutMS: 1000 },
  (p) => p.findOne({ _id: 101 }), "mongodb://localhost:1");
await probar("socketTimeoutMS", { socketTimeoutMS: 300 },
  (p) => p.find(lenta).toArray());
await probar("maxTimeMS", {},
  (p) => p.find(lenta, { maxTimeMS: 300 }).toArray());
await probar("waitQueueTimeoutMS", { maxPoolSize: 1, waitQueueTimeoutMS: 300 },
  (p) => Promise.all([
    p.find(lenta).toArray(),   // ocupa la única conexión
    p.findOne({ _id: 102 }),   // espera su turno
  ]));
