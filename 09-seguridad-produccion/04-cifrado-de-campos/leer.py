"""Busca un teléfono y descifra los que encuentra."""

from cifrado import ALEATORIO, DETERMINISTA, cifrador, cliente

clientes = cliente["brujula"]["clientes"]
for modo, algoritmo in [("determinista", DETERMINISTA), ("aleatorio", ALEATORIO)]:
    buscado = cifrador.encrypt("600 000 001", algoritmo, key_alt_name="telefonos")
    nombres = [ficha["nombre"] for ficha in clientes.find({"telefono": buscado})]
    print(f"Búsqueda con cifrado {modo}: {nombres}")

for ficha in clientes.find({"telefono": {"$exists": True}}):
    print(ficha["nombre"], "tiene el", cifrador.decrypt(ficha["telefono"]))
