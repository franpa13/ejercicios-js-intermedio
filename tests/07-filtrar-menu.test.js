const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { filtrarMenu } = require(`${carpeta}/07-filtrar-menu.js`);

const menu = [
  { nombre: "Latte", precio: 2200, disponible: true },
  { nombre: "Americano", precio: 1500, disponible: true },
  { nombre: "Cheesecake", precio: 3500, disponible: true },
  { nombre: "Brownie", precio: 1800, disponible: false },
];
test("devuelve los nombres disponibles dentro del precio", () => {
  assert.deepStrictEqual(filtrarMenu(menu, 2500), ["Latte", "Americano"]);
});
test("excluye los no disponibles", () => {
  assert.ok(!filtrarMenu(menu, 5000).includes("Brownie"));
});
test("si no hay coincidencias devuelve array vacío", () => {
  assert.deepStrictEqual(filtrarMenu(menu, 100), []);
});
