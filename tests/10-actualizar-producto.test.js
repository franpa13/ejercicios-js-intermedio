const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { actualizarProducto } = require(`${carpeta}/10-actualizar-producto.js`);

test("aplica los cambios", () => {
  const latte = { id: 1, nombre: "Latte", precio: 2200 };
  assert.deepStrictEqual(actualizarProducto(latte, { precio: 2500 }), { id: 1, nombre: "Latte", precio: 2500 });
});
test("no modifica el original", () => {
  const latte = { id: 1, nombre: "Latte", precio: 2200 };
  const nuevo = actualizarProducto(latte, { precio: 2500 });
  assert.strictEqual(nuevo.precio, 2500);
  assert.notStrictEqual(nuevo, latte);
  assert.deepStrictEqual(latte, { id: 1, nombre: "Latte", precio: 2200 });
});
