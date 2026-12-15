const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { calcularTotal } = require(`${carpeta}/01-total-pedido.js`);

test("suma precio por cantidad", () => {
  assert.strictEqual(calcularTotal([{ nombre: "Café", precio: 1500, cantidad: 2 }, { nombre: "Medialuna", precio: 800, cantidad: 3 }]), 5400);
});
test("aplica 10% de descuento si supera 10000", () => {
  assert.strictEqual(calcularTotal([{ nombre: "Torta", precio: 12000, cantidad: 1 }]), 10800);
});
test("pedido vacío da 0", () => {
  assert.strictEqual(calcularTotal([]), 0);
});
