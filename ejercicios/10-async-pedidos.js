/*
  Ejercicio 10 — Pedidos asincrónicos

  Te damos `obtenerProductos()`, que simula una API: devuelve una promesa con los productos después de 100 ms.
  Escribí la función `async` `buscarProducto(nombre)` que:
  - Espere los productos con `await`.
  - Devuelva el producto cuyo nombre coincida (sin importar mayúsculas).
  - Si no existe, lance un error con el mensaje `"Producto no encontrado"`.
  Bonus: probala con `try/catch`.

  Probalo con: npm test -- tests/10-async-pedidos.test.js
*/

function obtenerProductos() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([
      { id: 1, nombre: "Latte", precio: 2200 },
      { id: 2, nombre: "Americano", precio: 1500 },
      { id: 3, nombre: "Cheesecake", precio: 3500 },
    ]), 100);
  });
}

async function buscarProducto(nombre) {
  // Tu código acá
}

module.exports = { buscarProducto };
