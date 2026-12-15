const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { precioConIva } = require(`${carpeta}/01-precio-con-iva.js`);

test("suma el 21% de IVA", () => {
  assert.strictEqual(precioConIva(1000), 1210);
});
test("precio 0 da 0", () => {
  assert.strictEqual(precioConIva(0), 0);
});
