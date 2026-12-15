const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { Carrito } = require(`${carpeta}/09-clase-carrito.js`);

test("agrega y suma cantidades del mismo producto", () => {
  const c = new Carrito();
  c.agregar("Café", 1500);
  c.agregar("Café", 1500);
  c.agregar("Medialuna", 800);
  assert.strictEqual(c.cantidadTotal(), 3);
  assert.strictEqual(c.total(), 3800);
});
test("quita un producto", () => {
  const c = new Carrito();
  c.agregar("Café", 1500);
  c.agregar("Medialuna", 800);
  c.quitar("Café");
  assert.strictEqual(c.total(), 800);
});
test("carrito vacío", () => {
  const c = new Carrito();
  assert.strictEqual(c.total(), 0);
  assert.strictEqual(c.cantidadTotal(), 0);
});
