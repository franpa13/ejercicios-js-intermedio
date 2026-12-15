const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { filtrarMenu } = require(`${carpeta}/02-filtrar-menu.js`);

const menu = [
  { nombre: "Latte", precio: 2200, categoria: "cafe", disponible: true },
  { nombre: "Americano", precio: 1500, categoria: "cafe", disponible: true },
  { nombre: "Cheesecake", precio: 3500, categoria: "postre", disponible: true },
  { nombre: "Brownie", precio: 1800, categoria: "postre", disponible: false },
];
test("devuelve nombres disponibles y baratos, ordenados", () => {
  assert.deepStrictEqual(filtrarMenu(menu, 2500), ["Americano", "Latte"]);
});
test("excluye los no disponibles", () => {
  assert.ok(!filtrarMenu(menu, 5000).includes("Brownie"));
});
test("si no hay coincidencias devuelve array vacío", () => {
  assert.deepStrictEqual(filtrarMenu(menu, 100), []);
});
