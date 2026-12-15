const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { describirProducto } = require(`${carpeta}/06-describir-producto.js`);

test("producto disponible", () => {
  assert.strictEqual(describirProducto({ nombre: "Latte", precio: 2200, disponible: true }), "Latte cuesta $2200");
});
test("producto agotado", () => {
  assert.strictEqual(describirProducto({ nombre: "Brownie", precio: 1800, disponible: false }), "Brownie está agotado");
});
