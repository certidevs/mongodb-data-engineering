from zoneinfo import ZoneInfo

from pymongo import MongoClient

from conexion import URI

MADRID = ZoneInfo("Europe/Madrid")

with MongoClient(URI) as sin_zona, MongoClient(URI, tz_aware=True) as con_zona:
    fecha = sin_zona.brujula.pedidos.find_one({"_id": 50001})["fecha"]
    print("Sin tz_aware:", fecha, "·", fecha.tzinfo)
    print("  Si se toma como hora local:", fecha.astimezone(MADRID))

    fecha = con_zona.brujula.pedidos.find_one({"_id": 50001})["fecha"]
    print("Con tz_aware:", fecha)
    print("  En Madrid:", fecha.astimezone(MADRID))

    precio = con_zona.brujula.productos.find_one({"_id": 101})["precio"].to_decimal()
    print("Tres botas:", precio * 3, "· con float:", float(precio) * 3)
