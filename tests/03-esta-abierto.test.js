const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { estaAbierto } = require(`${carpeta}/03-esta-abierto.js`);

test("a las 10 está abierto", () => {
  assert.strictEqual(estaAbierto(10), true);
});
test("a las 8 ya abrió", () => {
  assert.strictEqual(estaAbierto(8), true);
});
test("a las 20 ya cerró", () => {
  assert.strictEqual(estaAbierto(20), false);
});
test("a las 3 está cerrado", () => {
  assert.strictEqual(estaAbierto(3), false);
});
