"""Línea de comandos del esqueleto: producto, pedidos y resumen.

Uso, desde la raíz del repositorio, con MongoDB arrancado:

    uv run python -m herramientas.app.cli producto 101
    uv run python -m herramientas.app.cli pedidos 1
    uv run python -m herramientas.app.cli resumen
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from pymongo import MongoClient  # noqa: E402

from herramientas.app import tienda  # noqa: E402

URI_POR_DEFECTO = "mongodb://localhost:27017/?directConnection=true"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Esqueleto sobre MongoDB")
    sub = parser.add_subparsers(dest="accion", required=True)
    p_producto = sub.add_parser("producto", help="Muestra un producto")
    p_producto.add_argument("id", type=int)
    p_pedidos = sub.add_parser("pedidos", help="Pedidos de un cliente")
    p_pedidos.add_argument("cliente", type=int)
    sub.add_parser("resumen", help="Pedidos e importe por canal")
    args = parser.parse_args(argv)

    uri = os.environ.get("MONGODB_URI", URI_POR_DEFECTO)
    with MongoClient(uri, serverSelectionTimeoutMS=5000) as cliente:
        db = cliente.brujula
        if args.accion == "producto":
            producto = tienda.buscar_producto(db, args.id)
            if producto is None:
                print(f"No existe el producto {args.id}")
                return 1
            print(json.dumps(producto, default=str, ensure_ascii=False, indent=2))
        elif args.accion == "pedidos":
            for pedido in tienda.pedidos_de_cliente(db, args.cliente):
                print(pedido["_id"], pedido["canal"], pedido["estado"], pedido["total"])
        else:
            for fila in tienda.resumen_por_canal(db):
                print(fila["_id"], fila["pedidos"], fila["importe"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
