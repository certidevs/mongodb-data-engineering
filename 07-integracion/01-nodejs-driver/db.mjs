import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI ?? "mongodb://localhost:27017/?directConnection=true";

export const cliente = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
export const db = cliente.db("brujula");
