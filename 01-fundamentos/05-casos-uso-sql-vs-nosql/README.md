# Casos de uso de MongoDB frente a SQL

Cuatro casos de una tienda y la pregunta que decide cada uno. El catálogo y los pedidos, la contabilidad, los informes y PostgreSQL con jsonb como tercera opción.

- `leccion.js`: los bloques de la lección, en orden, para la consola de `mongosh`

Con MongoDB arrancado y los datos cargados, pásalo entero desde la raíz del repositorio:

```bash
docker compose exec -T mongodb mongosh --quiet brujula < 01-fundamentos/05-casos-uso-sql-vs-nosql/leccion.js
```

Para ver cada resultado con calma, abre la consola con `docker compose exec mongodb mongosh brujula`
y copia los bloques de uno en uno.
