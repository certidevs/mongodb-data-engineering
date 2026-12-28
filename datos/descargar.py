"""Descarga los datos de Brújula y los deja junto a este fichero.

Uso, desde la carpeta del repositorio:

    uv run python datos/descargar.py

Baja brujula-mongodb.zip, lo descomprime y copia en `datos/` los JSON y el
CSV de la tienda, su `cargar.js` y el `LEEME.txt`. El `compose.yaml` que
trae el zip queda en la raíz del repositorio, para arrancar MongoDB con
`docker compose up -d --wait`. Si ya están descargados, no vuelve a bajar
nada.
"""

import shutil
import sys
import tempfile
import urllib.request
import zipfile
from pathlib import Path

URL = "https://files.certidevs.com/downloads/035d6ebcfd29b3e0/brujula-mongodb.zip"
AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
ZIP = AQUI / "brujula-mongodb.zip"
FICHEROS = [
    "clientes.json",
    "pedidos.json",
    "productos.csv",
    "productos.json",
    "resenas.json",
    "cargar.js",
]


def descargar() -> None:
    if ZIP.exists():
        print(f"Ya está descargado: {ZIP.name}")
        return
    print("Descargando brujula-mongodb.zip...")
    with urllib.request.urlopen(URL) as respuesta, ZIP.open("wb") as destino:
        shutil.copyfileobj(respuesta, destino)


def descomprimir() -> None:
    with tempfile.TemporaryDirectory() as temporal:
        with zipfile.ZipFile(ZIP) as archivo:
            archivo.extractall(temporal)
        origen = Path(temporal) / "brujula-mongodb"
        if not origen.is_dir():
            sys.exit("El zip no contiene la carpeta brujula-mongodb: revisa la descarga.")
        for fichero in sorted((origen / "datos").iterdir()):
            destino = AQUI / fichero.name
            shutil.copyfile(fichero, destino)
            print(f"  {destino.relative_to(RAIZ)}")
        compose = origen / "compose.yaml"
        if compose.exists():
            shutil.copyfile(compose, RAIZ / "compose.yaml")
            print("  compose.yaml")
        leeme = origen / "LEEME.txt"
        if leeme.exists():
            shutil.copyfile(leeme, AQUI / "LEEME.txt")


def comprobar() -> None:
    faltan = [nombre for nombre in FICHEROS if not (AQUI / nombre).exists()]
    if faltan:
        sys.exit("Faltan ficheros de datos: " + ", ".join(faltan))
    if not (RAIZ / "compose.yaml").exists():
        sys.exit("Falta el compose.yaml en la raíz: vuelve a descargar.")
    print(f"Listo: {len(FICHEROS)} ficheros en datos/ y compose.yaml en la raíz.")


if __name__ == "__main__":
    descargar()
    descomprimir()
    comprobar()
