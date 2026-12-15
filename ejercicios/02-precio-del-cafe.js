/*
  Ejercicio 02 — Precio del café según tamaño (Básico)

  La cafetería vende café en tres tamaños:
  - `"chico"`: $1200
  - `"mediano"`: $1500
  - `"grande"`: $1800
  Escribí una función que reciba el tamaño y devuelva el precio. Si el tamaño no existe, devolvé `null`.
  Practicás: `if / else if / else` o `switch`.

  Para ejecutarlo: node ejercicios/02-precio-del-cafe.js
*/

function precioCafe(tamanio) {
  // Tu código acá
}

// ---- Pruebas: compará lo que se muestra con el resultado esperado ----
console.log(precioCafe("chico")); // Esperado: 1200
console.log(precioCafe("grande")); // Esperado: 1800
console.log(precioCafe("gigante")); // Esperado: null
