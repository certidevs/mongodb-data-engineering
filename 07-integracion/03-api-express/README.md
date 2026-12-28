# Una API con Express y Zod

El código de la lección está en `modelos.mjs`, `validacion.mjs`, `server.mjs` y `api.test.mjs`.
Con MongoDB arrancado y los datos cargados, instala las bibliotecas y arranca el servidor:

```bash
npm install
PORT=3100 node server.mjs
```

Desde otra terminal, pide un listado filtrado:

```bash
curl -s 'http://127.0.0.1:3100/productos?categoria=Calzado&precioMin=100&limite=2&pagina=1'
```

Las pruebas usan otra base, `brujula_pruebas`, y la vacían antes de empezar. Tu tienda no se toca:

```bash
npm test
```
