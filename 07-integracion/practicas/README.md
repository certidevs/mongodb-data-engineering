# Prácticas del módulo 7

Dos programas nuevos con PyMongo, distintos de los de las lecciones:

| Práctica | Qué resuelve |
|---|---|
| `practica_1.py` | Guardar un pedido con `Decimal128` y leerlo de vuelta |
| `practica_2.py` | Actualizar con `find_one_and_update` y devolver el nuevo documento |

El enunciado está al principio de cada fichero, en forma de comentario, y
las comprobaciones, al final. Rellena las funciones donde pone
`raise NotImplementedError` y ejecuta la práctica con MongoDB arrancado:

```bash
uv run python 07-integracion/practicas/practica_1.py
uv run python 07-integracion/practicas/practica_2.py
```

Mientras queden funciones sin resolver, el script para con un
`NotImplementedError`. La solución de cada una está en `soluciones/`, y
también se puede ejecutar:

```bash
uv run python 07-integracion/practicas/soluciones/practica_1_resuelta.py
```
