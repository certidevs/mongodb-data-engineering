from pymongo import MongoClient
from pymongoarrow.api import find_pandas_all

from conexion import URI

with MongoClient(URI) as cliente:
    tabla = find_pandas_all(
        cliente.brujula.pedidos,
        {"canal": "App"},
        projection={"_id": 0, "fecha": 1, "estado": 1, "total": 1},
    )
print(tabla.head(3))
print(tabla.dtypes)
print(len(tabla), "pedidos")
