from pymongo.errors import OperationFailure

from buscar import productos

etapa = {"index": "significado", "path": "vector", "queryVector": [0.1] * 384,
         "numCandidates": 10, "limit": 3}
try:
    list(productos.aggregate([{"$vectorSearch": etapa}]))
except OperationFailure as error:
    print(error.details["errmsg"].split(":: caused by :: ")[-1])
