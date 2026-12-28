from buscar import palabras, productos, significado


def fusion(pregunta, limite=1):
    listas = {"palabras": palabras(pregunta, 20), "significado": significado(pregunta, 20)}
    return [{"$rankFusion": {"input": {"pipelines": listas}}}, {"$limit": limite}]


def primero(etapas):
    for d in productos.aggregate(etapas + [{"$project": {"nombre": 1}}]):
        return d["nombre"]
    return "nada"


preguntas = [
    "Algo para dormir sin pasar frío",
    "Una linterna para la cabeza",
    "Un chubasquero",
    "Luz para volver de noche por el monte",
    "Cargar el móvil varios días sin enchufes",
    "Algo para no perderme sin cobertura",
]
for pregunta in preguntas:
    print(pregunta)
    print("  palabras:   ", primero(palabras(pregunta, 1)))
    print("  significado:", primero(significado(pregunta, 1)))
    print("  fusión:     ", primero(fusion(pregunta)))
