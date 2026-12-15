const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { actualizarProducto } = require(`${carpeta}/07-actualizar-producto.js`);

test("aplica los cambios", () => {
  const latte = { id: 1, nombre: "Latte", precio: 2200 };
  assert.deepStrictEqual(actualizarProducto(latte, { precio: 2500 }), { id: 1, nombre: "Latte", precio: 2500, actualizado: true });
});
test("no modifica el original", () => {
  const latte = { id: 1, nombre: "Latte", precio: 2200 };
  actualizarProducto(latte, { precio: 2500 });
  assert.deepStrictEqual(latte, { id: 1, nombre: "Latte", precio: 2200 });
});
