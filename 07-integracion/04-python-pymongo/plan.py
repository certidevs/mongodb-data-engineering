from pymongo import MongoClient

from conexion import URI

with MongoClient(URI) as cliente:
    pedidos = cliente.brujula.pedidos
    plan = pedidos.find({"canal": "Web"}).explain()
    print("Sin índice:", plan["queryPlanner"]["winningPlan"]["stage"])

    pedidos.create_index("canal")
    ganador = pedidos.find({"canal": "Web"}).explain()["queryPlanner"]["winningPlan"]
    print("Con índice:", ganador["stage"], "sobre", ganador["inputStage"]["stage"])
    pedidos.drop_index("canal_1")
