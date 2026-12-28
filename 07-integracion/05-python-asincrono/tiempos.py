import asyncio
import time

from pymongo import AsyncMongoClient

from conexion import URI
from retraso import con_retraso


async def medir(uri):
    async with AsyncMongoClient(uri) as cliente:
        pedidos = cliente.brujula.pedidos

        async def buscar(n):
            return await pedidos.find_one({"_id": 50001 + n}, {"total": 1})

        await asyncio.gather(*(buscar(n) for n in range(50)))  # abre las conexiones

        una_a_una, a_la_vez = [], []
        for _ in range(20):
            inicio = time.perf_counter()
            for n in range(50):
                await buscar(n)
            una_a_una.append((time.perf_counter() - inicio) * 1000)

            inicio = time.perf_counter()
            await asyncio.gather(*(buscar(n) for n in range(50)))
            a_la_vez.append((time.perf_counter() - inicio) * 1000)

        print(f"  50 consultas una a una: {min(una_a_una):6.0f} ms")
        print(f"  50 consultas a la vez:  {min(a_la_vez):6.0f} ms")


async def main():
    print("Base en tu equipo")
    await medir(URI)

    servidor = await con_retraso(5)
    puerto = servidor.sockets[0].getsockname()[1]
    print("Con 5 ms de retraso en cada envío")
    await medir(f"mongodb://127.0.0.1:{puerto}/?directConnection=true")
    servidor.close()


asyncio.run(main())
