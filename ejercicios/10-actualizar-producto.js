/*
  Ejercicio 10 — Actualizar un producto sin modificarlo (Intermedio)

  Recibís un producto y un objeto con cambios. Devolvé un **producto nuevo** con los cambios aplicados, sin modificar el original.
  Ejemplo: `actualizarProducto({ nombre: "Latte", precio: 2200 }, { precio: 2500 })` → `{ nombre: "Latte", precio: 2500 }`.
  Practicás: spread (`...`) en objetos.

  Para ejecutarlo: node ejercicios/10-actualizar-producto.js
*/

function actualizarProducto(producto, cambios) {
  // Tu código acá
}

// ---- Pruebas: compará lo que se muestra con el resultado esperado ----
const latte = { id: 1, nombre: "Latte", precio: 2200 };
console.log(actualizarProducto(latte, { precio: 2500 })); // Esperado: { id: 1, nombre: 'Latte', precio: 2500 }
console.log(latte); // Esperado: { id: 1, nombre: 'Latte', precio: 2200 } (el original no cambia)
