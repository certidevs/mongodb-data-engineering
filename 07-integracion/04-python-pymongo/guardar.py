from datetime import datetime, timezone

from pymongo import MongoClient

from conexion import URI

with MongoClient(URI, serverSelectionTimeoutMS=5000) as cliente:
    db = cliente.brujula
    comprador = db.clientes.find_one({"_id": 1})
    producto = db.productos.find_one({"_id": 101})

    pedido = {
        "fecha": datetime.now(timezone.utc),
        "canal": "Web",
        "estado": "Pendiente",
        "cliente": {"_id": comprador["_id"], "nombre": comprador["nombre"],
                    "ciudad": comprador["direccion"]["ciudad"]},
        "lineas": [{"producto_id": producto["_id"], "nombre": producto["nombre"],
                    "unidades": 1, "precio": producto["precio"], "descuento": 0}],
        "total": producto["precio"],
    }
    resultado = db.pedidos.insert_one(pedido)
    print("Pedido guardado:", resultado.inserted_id)
    print("Total:", pedido["total"].to_decimal(), "·", type(pedido["total"]).__name__)
