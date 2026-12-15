const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { contarCaros } = require(`${carpeta}/05-contar-productos-caros.js`);

test("cuenta los que superan el límite", () => {
  assert.strictEqual(contarCaros([1200, 3500, 2800, 900], 2000), 2);
});
test("si ninguno supera el límite da 0", () => {
  assert.strictEqual(contarCaros([500, 700], 1000), 0);
});
test("un precio igual al límite no cuenta", () => {
  assert.strictEqual(contarCaros([2000], 2000), 0);
});
