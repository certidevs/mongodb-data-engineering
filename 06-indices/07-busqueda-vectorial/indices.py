import time

from pymongo import MongoClient
from pymongo.operations import SearchIndexModel

URI = "mongodb://localhost:27017/?directConnection=true"
productos = MongoClient(URI).brujula.productos

texto = {"type": "string", "analyzer": "lucene.spanish"}
productos.create_search_index(SearchIndexModel(name="palabras", definition={
    "mappings": {"dynamic": False, "fields": {"nombre": texto, "descripcion": texto}}
}))
productos.create_search_index(SearchIndexModel(
    name="significado",
    type="vectorSearch",
    definition={"fields": [
        {"type": "vector", "path": "vector", "numDimensions": 768, "similarity": "cosine"},
        {"type": "filter", "path": "precio"},
        {"type": "filter", "path": "precio_filtro"},
    ]},
))
while not all(i["queryable"] for i in productos.list_search_indexes()):
    time.sleep(1)
print([(i["name"], i["status"]) for i in productos.list_search_indexes()])
