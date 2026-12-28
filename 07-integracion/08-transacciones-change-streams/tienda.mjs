import { Decimal128 } from "mongodb";

export async function estado(db) {
  const botas = await db.collection("productos").findOne({ _id: 101 });
  const nuevos = await db.collection("pedidos").countDocuments({ estado: "Pendiente" });
  return `stock ${botas.stock} · pedidos nuevos ${nuevos}`;
}

export const pedido = (comprador) => ({
  fecha: new Date(),
  canal: "Web",
  estado: "Pendiente",
  cliente: { nombre: comprador },
  total: Decimal128.fromString("129.90"),
});
