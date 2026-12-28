# MongoDB: código, datos y prácticas

Material de trabajo del [curso de MongoDB](https://campus.certidevs.com/catalogo/cursos/certificado-completo-mongodb)
de CertiDevs, con el código de sus 61 lecciones.

Aquí está el material de trabajo del curso: los guiones de `mongosh`, las
órdenes de terminal y los programas de cada lección, sobre los datos de
Brújula, y algún extra para practicar. **No sustituye al curso**: las
explicaciones, las capturas y los retos evaluables están en el campus.

## Cómo empezar

Necesitas [uv](https://docs.astral.sh/uv/) y [Docker](https://docs.docker.com/).
Desde esta carpeta:

```bash
# Crea el entorno y baja Python y las bibliotecas
uv sync

# Descarga los datos de Brújula y deja el compose.yaml en la raíz
uv run python datos/descargar.py

# Arranca MongoDB y carga la tienda
docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js
```

Los datos no se suben al repositorio: se descargan, porque son grandes y
siempre salen iguales. Las bibliotecas de Node.js de las lecciones de
integración se instalan con `npm install` dentro de su carpeta.

Ningún ejemplo de este repositorio llama a un servicio de modelos ni gasta
saldo: no hay claves que configurar. La única lección que usa un modelo,
`06-indices/07-busqueda-vectorial`, calcula los vectores en tu equipo con
`fastembed`; la primera vez descarga unos 640 MB del modelo local.

## Qué hay dentro

| Módulo | Lecciones | Carpeta |
|---|---|---|
| 1. Fundamentos | 5 | [`01-fundamentos`](01-fundamentos/) |
| 2. Instalación y entorno | 6 | [`02-instalacion-entorno`](02-instalacion-entorno/) |
| 3. CRUD | 7 | [`03-crud`](03-crud/) |
| 4. Modelado | 6 | [`04-modelado`](04-modelado/) |
| 5. Aggregation | 9 | [`05-aggregation`](05-aggregation/) |
| 6. Índices y rendimiento | 8 | [`06-indices`](06-indices/) |
| 7. Integración | 9 | [`07-integracion`](07-integracion/) |
| 8. Réplicas y sharding | 4 | [`08-replicacion-sharding`](08-replicacion-sharding/) |
| 9. Seguridad y producción | 7 | [`09-seguridad-produccion`](09-seguridad-produccion/) |

Cada lección es una carpeta `NN-nombre` con su `README.md` y el código de la
lección: un `leccion.js` con sus bloques en orden cuando se trabaja en
`mongosh`, las órdenes de terminal en `ordenes.sh` o los programas que la
lección nombra. El `README` dice qué hay y cómo se ejecuta; la explicación
del tema está en la lección del curso.

### Extras para practicar

Cada módulo termina con su carpeta `practicas/`: prácticas nuevas, distintas
de los ejemplos de la lección y de sus retos, con el enunciado al principio
y las comprobaciones al final que fallan hasta que las resuelves. Su
solución está en `practicas/soluciones/`.

| Módulo | Prácticas | Además |
|---|---|---|
| 1. Fundamentos | [`practicas/`](01-fundamentos/practicas/) | [`chuleta.md`](01-fundamentos/chuleta.md) de `mongosh` |
| 2. Instalación y entorno | [`practicas/`](02-instalacion-entorno/practicas/) | [`chuleta.md`](02-instalacion-entorno/chuleta.md) de Docker y `mongosh` |
| 3. CRUD | [`practicas/`](03-crud/practicas/) | [`chuleta.md`](03-crud/chuleta.md) de `insert`, `find` y `update` |
| 4. Modelado | [`practicas/`](04-modelado/practicas/) | [`chuleta.md`](04-modelado/chuleta.md) de validación y patrones |
| 5. Aggregation | [`practicas/`](05-aggregation/practicas/) | [`chuleta.md`](05-aggregation/chuleta.md) de etapas |
| 6. Índices y rendimiento | [`practicas/`](06-indices/practicas/) | [`chuleta.md`](06-indices/chuleta.md) de `explain` e índices |
| 7. Integración | [`practicas/`](07-integracion/practicas/) | [`chuleta.md`](07-integracion/chuleta.md) de PyMongo, síncrono y asíncrono |
| 8. Réplicas y sharding | [`practicas/`](08-replicacion-sharding/practicas/) | |
| 9. Seguridad y producción | [`practicas/`](09-seguridad-produccion/practicas/) | |

### Herramientas para llevarte a un proyecto propio

[`herramientas/`](herramientas/) reúne piezas listas para reutilizar: un
cliente con reintentos y registro, un evaluador que comprueba una colección
contra expectativas y deja un informe, y un esqueleto de aplicación pequeña
sobre PyMongo. Vienen con sus pruebas en `herramientas/tests/`.

## Comprobar el repositorio

```bash
uv sync --group comprobacion
uv run python datos/descargar.py
uv run pytest
```

Las pruebas de `herramientas/` no necesitan servidor: usan clientes falsos.
Las prácticas se comprueban ejecutando su enunciado, que debe fallar, y su
solución, que debe pasar. Con MongoDB arrancado, los guiones de las lecciones
se pasan por `mongosh` con los datos recién cargados:

```bash
# Todos, o solo la carpeta que le digas
.github/comprobar-guiones.sh
.github/comprobar-guiones.sh 03-crud/01-insert
```

Algunos bloques fallan porque la lección enseña ese error: llevan delante el
comentario `Da error a propósito`. Los módulos 8 y 9 no entran, porque cada
lección levanta su propio servidor con su `ordenes.sh`.
