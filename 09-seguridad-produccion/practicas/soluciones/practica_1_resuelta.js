// Práctica 1: Un rol de solo lectura
//
// Crea en la base `admin` un rol que solo pueda leer la colección
// `pedidos` de Brújula, y comprueba que existe.
//
// Rellena las funciones marcadas con TODO y ejecuta:
//
//     docker compose cp 09-seguridad-produccion/practicas/. mongodb:/tmp/practicas
//     docker compose exec -T mongodb mongosh --quiet brujula /tmp/practicas/practica_1.js
//
// Cuando pasen las comprobaciones de abajo, la práctica está hecha. La
// solución está en soluciones/practica_1_resuelta.js.


function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error("Falta: " + mensaje)
}

function preparar() {
  try { db.getSiblingDB("admin").dropRole("lector_practica") } catch (e) {}
}

// Crea el rol `lector_practica` con permiso de lectura sobre `pedidos`.
function crear_rol() {
  db.getSiblingDB("admin").createRole({
    role: "lector_practica",
    privileges: [
      { resource: { db: "brujula", collection: "pedidos" }, actions: ["find"] }
    ],
    roles: []
  })
}
// True si el rol `lector_practica` existe.
function existe_rol() {
  return db.getSiblingDB("admin").getRole("lector_practica") !== null
}

preparar();

crear_rol()
comprobar(existe_rol(), "El rol existe")
db.getSiblingDB("admin").dropRole("lector_practica")

print("Práctica superada: el rol de solo lectura está creado.")
