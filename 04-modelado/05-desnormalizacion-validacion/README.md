# Desnormalización y validación de esquemas en MongoDB

El código de la lección está en `leccion.js`.
Con MongoDB arrancado y los datos cargados, ejecuta:

```bash
docker cp <carpeta-de-la-lección> mongodb:/tmp/lección
docker compose exec -T mongodb mongosh --quiet brujula /tmp/lección/leccion.js
```
