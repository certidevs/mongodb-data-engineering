import json
from pathlib import Path

from fastembed import TextEmbedding
from pymongo import MongoClient, UpdateOne

URI = "mongodb://localhost:27017/?directConnection=true"
productos = MongoClient(URI).brujula.productos
fichero = Path("datos/vectores.json")

if fichero.exists():
    vectores = json.loads(fichero.read_text(encoding="utf-8"))
else:
    modelo = TextEmbedding("jinaai/jina-embeddings-v2-base-es")
    fichas = list(productos.find({}, {"nombre": 1, "descripcion": 1}))
    textos = [f"{p['nombre']}. {p['descripcion']}" for p in fichas]
    calculados = modelo.embed(textos)
    vectores = {str(p["_id"]): v.tolist() for p, v in zip(fichas, calculados)}
    fichero.write_text(json.dumps(vectores), encoding="utf-8")

cambios = []
for p in productos.find({}, {"precio": 1}):
    datos = {"vector": vectores[str(p["_id"])]}
    datos["precio_filtro"] = float(p["precio"].to_decimal())
    cambios.append(UpdateOne({"_id": p["_id"]}, {"$set": datos}))
resultado = productos.bulk_write(cambios)
print(resultado.matched_count, "productos,", resultado.modified_count, "modificados")
print("cada vector tiene", len(vectores["101"]), "números")
