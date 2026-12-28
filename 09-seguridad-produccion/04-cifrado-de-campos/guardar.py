"""Cifra el teléfono de tres clientes antes de enviarlo al servidor."""

from cifrado import DETERMINISTA, cifrador, cliente

cliente["encryption"]["__keyVault"].create_index(
    "keyAltNames",
    unique=True,
    partialFilterExpression={"keyAltNames": {"$exists": True}},
)
if cifrador.get_key_by_alt_name("telefonos") is None:
    cifrador.create_data_key("local", key_alt_names=["telefonos"])

for id_, telefono in [(1, "600 000 001"), (2, "600 000 002"), (3, "600 000 001")]:
    cifrado = cifrador.encrypt(telefono, DETERMINISTA, key_alt_name="telefonos")
    cliente["brujula"]["clientes"].update_one({"_id": id_}, {"$set": {"telefono": cifrado}})
    print(f"Cliente {id_}: {telefono} sale cifrado, {len(cifrado)} bytes")
