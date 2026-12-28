import os

from pymongo import MongoClient

base = MongoClient(os.environ["MONGODB_URI"]).get_default_database()
usuarios = base.command("connectionStatus")["authInfo"]["authenticatedUsers"]
print(usuarios[0]["user"], "cuenta", base.pedidos.count_documents({}), "pedidos")
