import { pathToFileURL } from "node:url";
import express from "express";
import mongoose from "mongoose";
import { Producto, uri } from "./modelos.mjs";
import { camposDe, listadoQuery, productoEntrada } from "./validacion.mjs";

function errorValidacion(campos) {
  const error = new Error("Datos no válidos");
  error.status = 400;
  error.campos = campos;
  return error;
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: "256kb" }));

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.get("/productos", async (req, res, next) => {
    try {
      const parsed = listadoQuery.safeParse(req.query);
      if (!parsed.success) throw errorValidacion(camposDe(parsed.error));
      const { categoria, precioMin, precioMax, pagina, limite } = parsed.data;
      const filtro = {};
      if (categoria) filtro.categoria = categoria;
      if (precioMin !== undefined || precioMax !== undefined) {
        filtro.precio = {};
        if (precioMin !== undefined) {
          filtro.precio.$gte = mongoose.Types.Decimal128.fromString(String(precioMin));
        }
        if (precioMax !== undefined) {
          filtro.precio.$lte = mongoose.Types.Decimal128.fromString(String(precioMax));
        }
      }
      const [total, productos] = await Promise.all([
        Producto.countDocuments(filtro),
        Producto.find(filtro).select("_id nombre categoria precio stock tallas").sort({ _id: 1 }).skip((pagina - 1) * limite).limit(limite),
      ]);
      res.json({ total, pagina, limite, productos });
    } catch (error) {
      next(error);
    }
  });

  app.post("/productos", async (req, res, next) => {
    try {
      const parsed = productoEntrada.safeParse(req.body);
      if (!parsed.success) throw errorValidacion(camposDe(parsed.error));
      const { _id, nombre, categoria, precio, stock, tallas } = parsed.data;
      const producto = new Producto({
        _id,
        nombre,
        categoria,
        precio: mongoose.Types.Decimal128.fromString(String(precio)),
        stock,
        tallas,
      });
      await producto.save();
      res.status(201).json(producto);
    } catch (error) {
      next(error);
    }
  });

  app.use((error, _req, res, _next) => {
    if (error.code === 11000) {
      return res.status(409).json({
        error: "Ya existe un producto con ese valor",
        clave: error.keyValue,
      });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        error: "Datos no válidos",
        campos: Object.fromEntries(
          Object.entries(error.errors).map(([campo, fallo]) => [campo, fallo.message]),
        ),
      });
    }
    if (error.type === "entity.parse.failed") {
      return res.status(400).json({ error: "El cuerpo no es JSON válido", campos: {} });
    }
    if (error.status === 400) {
      return res.status(400).json({ error: error.message, campos: error.campos ?? {} });
    }
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  });

  return app;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await mongoose.connect(uri);
  const puerto = Number(process.env.PORT || 3000);
  createApp().listen(puerto, () => console.log(`API en http://127.0.0.1:${puerto}`));
}
