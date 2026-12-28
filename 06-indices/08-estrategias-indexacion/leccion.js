// Estrategias de indexación en MongoDB
//
// Guion de la lección `tutorial-mongodb-estrategias-indexacion`. Ejecuta de principio a fin cada
// bloque de `bloques/` y, si uno muestra un error como hace la
// lección, lo imprime y sigue con el siguiente.
//
// Copia primero la carpeta de la lección dentro del contenedor y
// ejecútalo con el servidor arrancado y los datos cargados:
//
//     docker cp <carpeta-de-la-lección> mongodb:/tmp/lección
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/lección/leccion.js
//
// Los datos de partida son los de Brújula; vuelve a cargarlos con
// `docker compose exec mongodb mongosh --quiet --file /datos/cargar.js`.

const ruta = (relativo) =>
  require("path").join(require("path").dirname(process.argv[process.argv.length - 1]), relativo);

try { load(ruta("bloques/01.js")) } catch (e) {
  print("Bloque 1 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/02.js")) } catch (e) {
  print("Bloque 2 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/03.js")) } catch (e) {
  print("Bloque 3 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/04.js")) } catch (e) {
  print("Bloque 4 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/05.js")) } catch (e) {
  print("Bloque 5 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/06.js")) } catch (e) {
  print("Bloque 6 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/07.js")) } catch (e) {
  print("Bloque 7 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/08.js")) } catch (e) {
  print("Bloque 8 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/09.js")) } catch (e) {
  print("Bloque 9 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/10.js")) } catch (e) {
  print("Bloque 10 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/11.js")) } catch (e) {
  print("Bloque 11 (la lección lo muestra a propósito): " + e.message)
}

try { load(ruta("bloques/12.js")) } catch (e) {
  print("Bloque 12 (la lección lo muestra a propósito): " + e.message)
}
