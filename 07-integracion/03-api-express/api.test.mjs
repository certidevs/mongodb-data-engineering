import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import mongoose from "mongoose";
import { createApp } from "./server.mjs";
import { Producto } from "./modelos.mjs";

const uriPruebas = process.env.MONGODB_URI_PRUEBAS ??
  "mongodb://localhost:27017/brujula_pruebas?directConnection=true";

let servidor;
let base;

const D = (valor) => mongoose.Types.Decimal128.fromString(String(valor));

before(async () => {
  await mongoose.connect(uriPruebas);
  await Producto.init();
  await Producto.deleteMany({});
  await Producto.insertMany([
    { _id: 9001, nombre: "Mochila Altiplano", categoria: "Mochilas", precio: D("89.95"), stock: 12, tallas: [] },
    { _id: 9002, nombre: "Mochila Ribera", categoria: "Mochilas", precio: D("54.50"), stock: 8, tallas: [] },
    { _id: 9003, nombre: "Botas Pico", categoria: "Calzado", precio: D("149.90"), stock: 5, tallas: ["40", "42"] },
    { _id: 9004, nombre: "Guantes Norte", categoria: "Accesorios", precio: D("19.99"), stock: 30, tallas: [] },
    { _id: 9005, nombre: "Cuchara Titán", categoria: "Cocina", precio: D("7.25"), stock: 0, tallas: [] },
  ]);
  servidor = createApp().listen(0);
  await new Promise((resolver) => servidor.once("listening", resolver));
  base = `http://127.0.0.1:${servidor.address().port}`;
});

after(async () => {
  await new Promise((resolver) => servidor.close(resolver));
  await mongoose.disconnect();
});

test("GET /productos pagina y devuelve el total", async () => {
  const respuesta = await fetch(`${base}/productos?limite=2&pagina=1`);
  assert.equal(respuesta.status, 200);
  const cuerpo = await respuesta.json();
  assert.equal(cuerpo.total, 5);
  assert.equal(cuerpo.productos.length, 2);
  assert.equal(cuerpo.productos[0]._id, 9001);
});

test("GET /productos filtra por categoría y precio mínimo", async () => {
  const respuesta = await fetch(`${base}/productos?categoria=Mochilas&precioMin=60`);
  const cuerpo = await respuesta.json();
  assert.equal(cuerpo.total, 1);
  assert.equal(cuerpo.productos[0].nombre, "Mochila Altiplano");
});

test("GET /productos rechaza un límite mayor que 50", async () => {
  const respuesta = await fetch(`${base}/productos?limite=51`);
  assert.equal(respuesta.status, 400);
  const cuerpo = await respuesta.json();
  assert.ok(cuerpo.campos.limite);
});

test("POST /productos crea un producto válido", async () => {
  const respuesta = await fetch(`${base}/productos`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ _id: 9006, nombre: "Linterna Vetta", categoria: "Accesorios", precio: 24.9, stock: 15 }),
  });
  assert.equal(respuesta.status, 201);
  const cuerpo = await respuesta.json();
  assert.equal(cuerpo.nombre, "Linterna Vetta");
  assert.equal(cuerpo.precio, "24.9");
});

test("POST /productos rechaza precio negativo y nombre vacío", async () => {
  const respuesta = await fetch(`${base}/productos`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ _id: 9007, nombre: "  ", categoria: "Accesorios", precio: -5, stock: 1 }),
  });
  assert.equal(respuesta.status, 400);
  const cuerpo = await respuesta.json();
  assert.ok(cuerpo.campos.nombre);
  assert.ok(cuerpo.campos.precio);
});

test("POST /productos con nombre repetido responde 409", async () => {
  const respuesta = await fetch(`${base}/productos`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ _id: 9008, nombre: "Mochila Altiplano", categoria: "Mochilas", precio: 99, stock: 1 }),
  });
  assert.equal(respuesta.status, 409);
});
