/*
  Ejercicio 07 — Filtrar el menú (Intermedio)

  Recibís el menú (array de productos `{ nombre, precio, disponible }`) y un precio máximo.
  Devolvé un array **solo con los nombres** de los productos disponibles que cuesten igual o menos que el precio máximo.
  Practicás: `filter` y `map`.

  Para ejecutarlo: node ejercicios/07-filtrar-menu.js
*/

function filtrarMenu(menu, precioMaximo) {
  // Tu código acá
}

// ---- Pruebas: compará lo que se muestra con el resultado esperado ----
const menu = [
  { nombre: "Latte", precio: 2200, disponible: true },
  { nombre: "Americano", precio: 1500, disponible: true },
  { nombre: "Cheesecake", precio: 3500, disponible: true },
  { nombre: "Brownie", precio: 1800, disponible: false },
];
console.log(filtrarMenu(menu, 2500)); // Esperado: [ 'Latte', 'Americano' ]
console.log(filtrarMenu(menu, 100)); // Esperado: []
