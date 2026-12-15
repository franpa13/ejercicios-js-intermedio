const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { totalVentas } = require(`${carpeta}/04-total-de-ventas.js`);

test("suma todas las ventas", () => {
  assert.strictEqual(totalVentas([1500, 2200, 800]), 4500);
});
test("sin ventas da 0", () => {
  assert.strictEqual(totalVentas([]), 0);
});
