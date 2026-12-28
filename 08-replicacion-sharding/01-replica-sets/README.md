# Replica sets en MongoDB

Levanta un replica set de tres nodos, mata el primario mientras entran pedidos y mide cuánto tarda otro en ocupar su puesto sin perder nada confirmado.

- `replica-set/compose.yaml`
- `replica-set/en_cada_nodo.py`
- `replica-set/escribir.py`
- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`
- `ordenes.sh`: las órdenes de terminal de la lección, en orden

Esta lección trabaja con su propio servidor: `ordenes.sh` lo prepara y dice cuándo se abre la consola.
Copia los bloques de uno en uno.
