const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { clientesUnicos } = require(`${carpeta}/06-clientes-unicos.js`);

test("saca duplicados y ordena", () => {
  const pedidos = [
    { cliente: "Sofía", producto: "Latte" },
    { cliente: "Ana", producto: "Café" },
    { cliente: "Sofía", producto: "Brownie" },
  ];
  assert.deepStrictEqual(clientesUnicos(pedidos), ["Ana", "Sofía"]);
});
test("sin pedidos devuelve array vacío", () => {
  assert.deepStrictEqual(clientesUnicos([]), []);
});
