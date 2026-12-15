/*
  Ejercicio 08 — Total del pedido (Intermedio)

  Recibís un pedido como un array de items `{ nombre, precio, cantidad }`.
  Devolvé el total a pagar. Si el total supera $10.000, aplicá un 10% de descuento.
  Practicás: `reduce`.

  Para ejecutarlo: node ejercicios/08-total-pedido.js
*/

function calcularTotal(pedido) {
  // Tu código acá
}

// ---- Pruebas: compará lo que se muestra con el resultado esperado ----
console.log(calcularTotal([{ nombre: "Café", precio: 1500, cantidad: 2 }, { nombre: "Medialuna", precio: 800, cantidad: 3 }])); // Esperado: 5400
console.log(calcularTotal([{ nombre: "Torta", precio: 12000, cantidad: 1 }])); // Esperado: 10800 (con 10% de descuento)
