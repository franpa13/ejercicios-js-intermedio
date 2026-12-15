const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { contarPalabras } = require(`${carpeta}/05-contar-palabras.js`);

test("cuenta ignorando mayúsculas y signos", () => {
  assert.deepStrictEqual(contarPalabras("Rico café. Café rico!"), { rico: 2, "café": 2 });
});
test("texto vacío da objeto vacío", () => {
  assert.deepStrictEqual(contarPalabras(""), {});
});
test("maneja espacios de más", () => {
  assert.deepStrictEqual(contarPalabras("  muy   bueno  "), { muy: 1, bueno: 1 });
});
