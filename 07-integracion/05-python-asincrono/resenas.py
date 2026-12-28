import asyncio
from datetime import datetime, timezone

from pymongo import AsyncMongoClient

from conexion import URI


async def publicar(db, resena):
    resultado = await db.resenas.insert_one(resena)
    return resultado.inserted_id


async def sin_responder(db, producto_id):
    cursor = db.resenas.find(
        {"producto_id": producto_id, "respondida": {"$ne": True}},
        {"_id": 0, "autor": 1, "puntuacion": 1},
    ).sort([("puntuacion", 1), ("autor", 1)])
    return await cursor.to_list()


async def responder(db, resena_id):
    resultado = await db.resenas.update_one(
        {"_id": resena_id}, {"$set": {"respondida": True}})
    return resultado.modified_count == 1


async def resumen(db, producto_id):
    cursor = await db.resenas.aggregate([
        {"$match": {"producto_id": producto_id}},
        {"$group": {"_id": "$puntuacion", "total": {"$sum": 1}}},
        {"$sort": {"_id": -1}},
    ])
    return await cursor.to_list()


async def main():
    async with AsyncMongoClient(URI) as cliente:
        db = cliente.brujula
        nueva = await publicar(db, {
            "producto_id": 101, "autor": "Alba", "puntuacion": 2,
            "texto": "La talla 38 me queda pequeña",
            "fecha": datetime.now(timezone.utc)})
        print("Sin responder:", await sin_responder(db, 101))
        print("Respondida:", await responder(db, nueva))
        print("Otra vez:", await responder(db, nueva))
        print("Por puntuación:", await resumen(db, 101))
        await db.resenas.delete_one({"_id": nueva})


asyncio.run(main())
