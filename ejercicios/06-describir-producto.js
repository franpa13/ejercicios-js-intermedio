/*
  Ejercicio 06 — Describir un producto (Básico)

  Recibís un producto como objeto: `{ nombre: "Latte", precio: 2200, disponible: true }`.
  Devolvé un texto así:
  - Si está disponible: `"Latte cuesta $2200"`
  - Si no está disponible: `"Latte está agotado"`
  Practicás: objetos, acceder a propiedades y template strings.

  Para ejecutarlo: node ejercicios/06-describir-producto.js
*/

function describirProducto(producto) {
  // Tu código acá
}

// ---- Pruebas: compará lo que se muestra con el resultado esperado ----
console.log(describirProducto({ nombre: "Latte", precio: 2200, disponible: true })); // Esperado: Latte cuesta $2200
console.log(describirProducto({ nombre: "Brownie", precio: 1800, disponible: false })); // Esperado: Brownie está agotado
