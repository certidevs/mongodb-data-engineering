# Herramientas para llevarte a un proyecto propio

Piezas pequeñas y probadas que puedes copiar a tu propio proyecto. No
dependen de las lecciones: cada una se entiende por sí sola.

| Fichero | Qué hace |
|---|---|
| `cliente.py` | `ClienteMongo`: abre el cliente con reintentos acotados ante errores transitorios y deja constancia en el registro |
| `evaluador.py` | `Evaluador`: comprueba una colección contra expectativas (número de documentos por filtro) y escribe un informe |
| `app/tienda.py` | Consultas de la tienda: buscar un producto, pedidos de un cliente y resumen por canal |
| `app/cli.py` | Línea de comandos del esqueleto: `producto`, `pedidos` y `resumen` |

Uso rápido:

```bash
uv run python -m herramientas.app.cli producto 101
uv run python -m herramientas.app.cli resumen
```

Las pruebas de las tres piezas están en `herramientas/tests/` y no
necesitan servidor: usan clientes y colecciones falsos. Ejecútalas con
`uv run pytest herramientas/tests/`.
