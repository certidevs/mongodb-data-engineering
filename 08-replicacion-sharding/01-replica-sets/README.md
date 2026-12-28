# Replica sets en MongoDB

El código de la lección está en `replica-set/compose.yaml`, `replica-set/escribir.py`, `replica-set/en_cada_nodo.py`, `leccion.js`.
Con MongoDB arrancado y los datos cargados, ejecuta:

```bash
docker cp <carpeta-de-la-lección> mongodb:/tmp/lección
docker compose exec -T mongodb mongosh --quiet brujula /tmp/lección/leccion.js
```
