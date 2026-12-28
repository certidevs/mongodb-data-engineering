import asyncio

from pymongo import AsyncMongoClient

from conexion import URI


async def main():
    async with AsyncMongoClient(URI) as cliente:
        print(cliente.brujula.pedidos.find_one({"_id": 50001}))  # falta await


asyncio.run(main())
