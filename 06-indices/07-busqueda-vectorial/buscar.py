from fastembed import TextEmbedding
from pymongo import MongoClient

URI = "mongodb://localhost:27017/?directConnection=true"
productos = MongoClient(URI).brujula.productos
modelo = TextEmbedding("jinaai/jina-embeddings-v2-base-es")


def palabras(pregunta, limite=3):
    busqueda = {"query": pregunta, "path": ["nombre", "descripcion"]}
    return [{"$search": {"index": "palabras", "text": busqueda}}, {"$limit": limite}]


def significado(pregunta, limite=3, filtro=None):
    vector = next(iter(modelo.query_embed(pregunta))).tolist()
    etapa = {"index": "significado", "path": "vector", "queryVector": vector,
             "numCandidates": 36, "limit": limite}
    if filtro:
        etapa["filter"] = filtro
    return [{"$vectorSearch": etapa}]


def ver(etapas, puntos):
    proyeccion = {"$project": {"nombre": 1, "p": {"$meta": puntos}}}
    for d in productos.aggregate(etapas + [proyeccion]):
        print(f"  {d['p']:.3f}  {d['nombre']}")
