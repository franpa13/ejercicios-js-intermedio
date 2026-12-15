const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { agruparPorCategoria } = require(`${carpeta}/03-agrupar-categoria.js`);

test("agrupa los nombres por categoría", () => {
  const menu = [
    { nombre: "Latte", categoria: "cafe" },
    { nombre: "Cheesecake", categoria: "postre" },
    { nombre: "Americano", categoria: "cafe" },
  ];
  assert.deepStrictEqual(agruparPorCategoria(menu), { cafe: ["Latte", "Americano"], postre: ["Cheesecake"] });
});
test("menú vacío da objeto vacío", () => {
  assert.deepStrictEqual(agruparPorCategoria([]), {});
});
