import { cliente, db } from "./db.mjs";

try {
  await db.command({ ping: 1 });
  console.log("MongoDB responde");
} catch (error) {
  console.log(error.name);
} finally {
  await cliente.close();
}
