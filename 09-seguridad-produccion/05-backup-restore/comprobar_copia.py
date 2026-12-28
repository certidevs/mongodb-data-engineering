"""Copia la base, restaura la copia con otro nombre y compara las dos."""

import subprocess
import time
from datetime import datetime
from pathlib import Path

from pymongo import MongoClient

Path("copias").mkdir(exist_ok=True)
copia = Path("copias") / f"brujula-{datetime.now():%Y%m%d-%H%M%S}.archive.gz"


def en_el_servidor(*orden, **ficheros):
    inicio = time.monotonic()
    comando = ["docker", "compose", "exec", "-T", "mongodb", *orden]
    subprocess.run(comando, check=True, **ficheros)
    return time.monotonic() - inicio


volcado = ("mongodump", "--quiet", "--db", "brujula", "--gzip", "--archive")
restauracion = ("mongorestore", "--quiet", "--gzip", "--archive", "--drop",
                "--nsFrom", "brujula.*", "--nsTo", "comprobacion.*")

with copia.open("wb") as salida:
    al_copiar = en_el_servidor(*volcado, stdout=salida)
with copia.open("rb") as entrada:
    al_restaurar = en_el_servidor(*restauracion, stdin=entrada)

cliente = MongoClient("mongodb://localhost:27017/?directConnection=true")
original, restaurada = cliente["brujula"], cliente["comprobacion"]
fallos = 0
for nombre in sorted(original.list_collection_names()):
    documentos = [base[nombre].count_documents({}) for base in (original, restaurada)]
    indices = [len(list(base[nombre].list_indexes())) for base in (original, restaurada)]
    print(f"{nombre}: {documentos[0]} y {documentos[1]} documentos,"
          f" {indices[0]} y {indices[1]} índices")
    fallos += documentos[0] != documentos[1] or indices[0] != indices[1]
cliente.drop_database("comprobacion")

print(f"Copiar: {al_copiar:.1f} s. Restaurar: {al_restaurar:.1f} s."
      f" Tamaño: {copia.stat().st_size / 1_000_000:.1f} MB")
if fallos:
    raise SystemExit(f"NO VALE: {copia}. Colecciones que no coinciden: {fallos}")
print(f"Copia comprobada: {copia}")
