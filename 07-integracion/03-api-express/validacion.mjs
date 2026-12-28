import { z } from "zod";

export const productoEntrada = z.object({
  _id: z.number().int().positive({ error: "_id debe ser un entero positivo" }),
  nombre: z.string().trim().min(1, { error: "nombre no puede estar vacío" }).max(120),
  categoria: z.string().trim().min(1, { error: "categoria no puede estar vacía" }).max(60),
  precio: z.number().positive({ error: "precio debe ser mayor que cero" }),
  stock: z.number().int().nonnegative({ error: "stock no puede ser negativo" }),
  tallas: z.array(z.string().min(1)).default([]),
});

export const listadoQuery = z.object({
  categoria: z.string().trim().min(1).optional(),
  precioMin: z.coerce.number().nonnegative({ error: "precioMin no puede ser negativo" }).optional(),
  precioMax: z.coerce.number().nonnegative({ error: "precioMax no puede ser negativo" }).optional(),
  pagina: z.coerce.number().int().positive({ error: "pagina debe ser un entero positivo" }).default(1),
  limite: z.coerce.number().int().positive().max(50, { error: "limite no puede superar 50" }).default(20),
}).superRefine((datos, ctx) => {
  if (datos.precioMin !== undefined && datos.precioMax !== undefined &&
      datos.precioMax < datos.precioMin) {
    ctx.addIssue({
      code: "custom",
      path: ["precioMax"],
      message: "precioMax no puede ser menor que precioMin",
    });
  }
});

export function camposDe(error) {
  const campos = {};
  for (const issue of error.issues) {
    const clave = String(issue.path[0] ?? "datos");
    if (!campos[clave]) campos[clave] = issue.message;
  }
  return campos;
}
