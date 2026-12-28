"""Consultas de la tienda Brújula sobre PyMongo.

Es un esqueleto: cada función recibe la base de datos y devuelve datos
simples, sin formatear. La presentación queda en la interfaz que la use.
Las pruebas usan una base falsa, así que no necesitan servidor.
"""

from __future__ import annotations

from typing import Any


def buscar_producto(db: Any, producto_id: int) -> dict[str, Any] | None:
    """Devuelve el producto con ese identificador, o None si no existe."""
    return db.productos.find_one({"_id": producto_id})


def pedidos_de_cliente(db: Any, cliente_id: int) -> list[dict[str, Any]]:
    """Pedidos de un cliente, del más reciente al más antiguo."""
    return list(db.pedidos.find({"cliente._id": cliente_id}).sort("fecha", -1))


def resumen_por_canal(db: Any) -> list[dict[str, Any]]:
    """Pedidos e importe total por canal, del mayor al menor."""
    return list(db.pedidos.aggregate([
        {"$group": {"_id": "$canal", "pedidos": {"$sum": 1},
                    "importe": {"$sum": "$total"}}},
        {"$sort": {"pedidos": -1}},
    ]))
