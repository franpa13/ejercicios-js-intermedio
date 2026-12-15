const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { formatearPrecio } = require(`${carpeta}/04-formatear-precios.js`);

test("formatea miles con punto", () => {
  assert.strictEqual(formatearPrecio(15000), "$ 15.000");
});
test("redondea los decimales", () => {
  assert.strictEqual(formatearPrecio(1499.6), "$ 1.500");
});
test("números chicos sin separador", () => {
  assert.strictEqual(formatearPrecio(800), "$ 800");
});
test("millones", () => {
  assert.strictEqual(formatearPrecio(1250000), "$ 1.250.000");
});
