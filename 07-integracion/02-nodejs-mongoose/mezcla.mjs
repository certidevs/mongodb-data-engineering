import { MongoClient, ObjectId } from "mongodb";
import mongoose from "mongoose";
import { uri } from "./modelos.mjs";

const cliente = new MongoClient(uri);
const pedidos = cliente.db("brujula").collection("pedidos");
try {
  await pedidos.findOne({ _id: new mongoose.Types.ObjectId() });
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}
console.log("Con el ObjectId de mongodb:", await pedidos.findOne({ _id: new ObjectId() }));
await cliente.close();
