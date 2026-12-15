const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { precioCafe } = require(`${carpeta}/02-precio-del-cafe.js`);

test("chico cuesta 1200", () => {
  assert.strictEqual(precioCafe("chico"), 1200);
});
test("mediano cuesta 1500", () => {
  assert.strictEqual(precioCafe("mediano"), 1500);
});
test("grande cuesta 1800", () => {
  assert.strictEqual(precioCafe("grande"), 1800);
});
test("tamaño inexistente da null", () => {
  assert.strictEqual(precioCafe("gigante"), null);
});
