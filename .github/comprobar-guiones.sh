#!/usr/bin/env bash
# Pasa por mongosh el leccion.js de cada lección, con los datos recién cargados.
# Los errores que la lección enseña van marcados con «Da error a propósito»: tienen que salir esos y ninguno más.
# Los módulos 8 y 9 no entran: cada lección levanta su propio servidor.
#
# Uso, desde la carpeta del repositorio y con MongoDB arrancado:  .github/comprobar-guiones.sh [carpeta…]
set -uo pipefail
cd "$(dirname "$0")/.."

mongosh() { docker compose exec -T mongodb mongosh --quiet "$@"; }
vaciar='db.getMongo().getDBNames()
  .filter((n) => !["admin", "local", "config"].includes(n) && !n.startsWith("__"))
  .forEach((n) => db.getSiblingDB(n).dropDatabase())'

malos=()
[ $# -gt 0 ] || set -- 0[1-7]*/*/
for carpeta in "$@"; do
  guion="${carpeta%/}/leccion.js"
  [ -f "$guion" ] || continue
  mongosh --eval "$vaciar" > /dev/null
  mongosh --file /datos/cargar.js > /dev/null
  salida=$(timeout 180 docker compose exec -T mongodb mongosh --quiet brujula < "$guion" 2>&1)
  codigo=$?
  salen=$(grep -c "Uncaught" <<< "$salida")
  esperados=$(grep -c "^// Da error a propósito" "$guion")
  if [ "$codigo" -eq 0 ] && [ "$salen" -eq "$esperados" ]; then
    echo "bien    $guion ($esperados errores a propósito)"
  else
    echo "MAL     $guion: salen $salen errores y se esperaban $esperados (código $codigo)"
    { grep -A3 "Uncaught" <<< "$salida"; tail -3 <<< "$salida"; } | cut -c1-200 | sed 's/^/          /'
    malos+=("$guion")
  fi
done

if [ "${#malos[@]}" -gt 0 ]; then
  printf '::error::%s\n' "${malos[@]}"
  exit 1
fi
