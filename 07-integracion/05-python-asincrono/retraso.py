import asyncio


async def con_retraso(milisegundos, destino=("localhost", 27017)):
    async def copiar(origen, salida):
        while datos := await origen.read(65536):
            await asyncio.sleep(milisegundos / 1000)
            salida.write(datos)
            await salida.drain()
        salida.close()

    async def atender(lector, escritor):
        lector_bd, escritor_bd = await asyncio.open_connection(*destino)
        await asyncio.gather(copiar(lector, escritor_bd), copiar(lector_bd, escritor))

    return await asyncio.start_server(atender, "127.0.0.1", 0)
