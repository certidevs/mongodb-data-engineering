from bson.decimal128 import Decimal128
from pymongo.errors import OperationFailure

from buscar import significado, ver


def probar(filtro):
    print(filtro)
    try:
        etapas = significado("Algo para dormir sin pasar frío", filtro=filtro)
        ver(etapas, "vectorSearchScore")
    except OperationFailure as error:
        print(" ", error.details["errmsg"].split(":: caused by :: ")[-1])


probar({"precio": {"$lt": Decimal128("60")}})
probar({"precio": {"$lt": 60}})
probar({"precio_filtro": {"$lt": 60}})
