/*
  Ejercicio 09 — Clientes únicos (Intermedio)

  Recibís un array de pedidos `{ cliente, producto }`. Devolvé un array con los nombres de los clientes **sin repetir**, en el orden en que aparecen.
  Practicás: `map` y `Set`.

  Para ejecutarlo: node ejercicios/09-clientes-unicos.js
*/

function clientesUnicos(pedidos) {
  // Tu código acá
}

// ---- Pruebas: compará lo que se muestra con el resultado esperado ----
const pedidos = [
  { cliente: "Sofía", producto: "Latte" },
  { cliente: "Ana", producto: "Café" },
  { cliente: "Sofía", producto: "Brownie" },
];
console.log(clientesUnicos(pedidos)); // Esperado: [ 'Sofía', 'Ana' ]
