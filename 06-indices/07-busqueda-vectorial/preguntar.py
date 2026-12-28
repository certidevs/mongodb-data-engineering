import sys

from buscar import palabras, significado, ver

pregunta = sys.argv[1]
print("por palabras")
ver(palabras(pregunta), "searchScore")
print("por significado")
ver(significado(pregunta), "vectorSearchScore")
