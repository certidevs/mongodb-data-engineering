# Chuleta: Docker y `mongosh`

| Quieres | Escribe |
|---|---|
| Arrancar MongoDB y esperar a que esté listo | `docker compose up -d --wait` |
| Cargar los datos de Brújula | `docker compose exec mongodb mongosh --quiet --file /datos/cargar.js` |
| Abrir la consola | `docker compose exec mongodb mongosh brujula` |
| Ejecutar un guion | `docker compose exec mongodb mongosh --quiet brujula guion.js` |
| Ver los contenedores | `docker compose ps -a` |
| Parar y borrar el contenedor, conservando los datos | `docker compose down` |
| Borrar también los volúmenes | `docker compose down -v` |
| Ver los volúmenes | `docker volume ls` |
| Importar un JSON de una línea por documento | `docker compose exec -T mongodb mongoimport --db brujula --collection productos --file /datos/productos.json` |
| Exportar una colección | `docker compose exec -T mongodb mongoexport --db brujula --collection productos --out /datos/productos.json` |

Con `directConnection=true` en la cadena de conexión conectas a un replica
set de un solo nodo anunciado como `mongodb`, que solo existe dentro de
Docker.
