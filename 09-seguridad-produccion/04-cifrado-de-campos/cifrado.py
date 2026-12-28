"""Lo que comparten los programas: la clave maestra, la conexión y el cifrador."""

import os
from pathlib import Path

from bson.binary import STANDARD
from bson.codec_options import CodecOptions
from pymongo import MongoClient
from pymongo.encryption import Algorithm, ClientEncryption

FICHERO = Path("clave_maestra.bin")
if not FICHERO.exists():
    FICHERO.write_bytes(os.urandom(96))  # 96 bytes al azar: solo para pruebas

cliente = MongoClient("mongodb://localhost:27017/?directConnection=true")
cifrador = ClientEncryption(
    {"local": {"key": FICHERO.read_bytes()}},
    "encryption.__keyVault",
    cliente,
    CodecOptions(uuid_representation=STANDARD),
)
DETERMINISTA = Algorithm.AEAD_AES_256_CBC_HMAC_SHA_512_Deterministic
ALEATORIO = Algorithm.AEAD_AES_256_CBC_HMAC_SHA_512_Random
