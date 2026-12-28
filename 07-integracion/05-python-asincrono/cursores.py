import asyncio

from pymongo import AsyncMongoClient

from conexion import URI


async def main():
    async with AsyncMongoClient(URI) as cliente:
        pedidos = cliente.brujula.pedidos

        cursor = pedidos.find({"canal": "App"}, {"_id": 1}).sort("_id", 1).limit(3)
        print("find() sin await:", type(cursor).__name__)
        print("to_list:", [p["_id"] for p in await cursor.to_list()])

        etapas = [{"$group": {"_id": "$canal", "pedidos": {"$sum": 1}}},
                  {"$sort": {"pedidos": -1}}]
        async for canal in await pedidos.aggregate(etapas):
            print("async for:", canal["_id"], canal["pedidos"])


asyncio.run(main())
