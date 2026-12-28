import { cliente, db } from "./db.mjs";

const comprador = await db.collection("clientes").findOne({ _id: 1 });
const producto = await db.collection("productos").findOne({ _id: 101 });

const pedido = {
  fecha: new Date(),
  canal: "Web",
  estado: "Pendiente",
  cliente: {
    _id: comprador._id,
    nombre: comprador.nombre,
    ciudad: comprador.direccion.ciudad,
  },
  lineas: [
    {
      producto_id: producto._id,
      nombre: producto.nombre,
      unidades: 1,
      precio: producto.precio,
      descuento: 0,
    },
  ],
  total: producto.precio,
};

const resultado = await db.collection("pedidos").insertOne(pedido);
console.log("Pedido guardado:", resultado.insertedId.toString());
console.log("Total:", pedido.total.toString(), "·", pedido.total.constructor.name);
await cliente.close();
