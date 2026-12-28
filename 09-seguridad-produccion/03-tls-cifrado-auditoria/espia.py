"""Se pone en medio, como quien escucha la red, y guarda todo lo que pasa."""

import re
import socket
import sys
import threading

from pymongo import MongoClient

visto = bytearray()


def reenviar(origen, destino):
    try:
        while datos := origen.recv(65536):
            visto.extend(datos)
            destino.sendall(datos)
    except OSError:
        pass  # una de las dos puntas ya ha cerrado


def escuchar(puerta):
    while True:
        cliente = puerta.accept()[0]
        servidor = socket.create_connection(("localhost", 27017))
        for ida, vuelta in ((cliente, servidor), (servidor, cliente)):
            threading.Thread(target=reenviar, args=(ida, vuelta), daemon=True).start()


puerta = socket.create_server(("localhost", 27018))
threading.Thread(target=escuchar, args=(puerta,), daemon=True).start()

cifrado = {"tls": True, "tlsCAFile": "certs/ca.pem"} if "--tls" in sys.argv else {}
with MongoClient("localhost", 27018, directConnection=True, **cifrado) as web:
    fichas = web["brujula"]["clientes"].find({"email": {"$ne": None}}, limit=3)
    print("La web recibe:", ", ".join(ficha["email"] for ficha in fichas))

legibles = sorted(set(re.findall(rb"[\w.]+@example\.com", bytes(visto))))
print(f"Por la red han pasado {len(visto)} bytes")
print("El espía lee:", ", ".join(c.decode() for c in legibles) or "ningún correo")
