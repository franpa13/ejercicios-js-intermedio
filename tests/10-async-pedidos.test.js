const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { buscarProducto } = require(`${carpeta}/10-async-pedidos.js`);

test("encuentra el producto sin importar mayúsculas", async () => {
  const p = await buscarProducto("latte");
  assert.deepStrictEqual(p, { id: 1, nombre: "Latte", precio: 2200 });
});
test("lanza error si no existe", async () => {
  await assert.rejects(() => buscarProducto("Mate"), { message: "Producto no encontrado" });
});
