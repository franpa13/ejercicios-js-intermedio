const test = require("node:test");
const assert = require("node:assert");
const carpeta = process.env.CARPETA || "../ejercicios";
const { crearTurnero } = require(`${carpeta}/08-turnos-closure.js`);

test("devuelve turnos consecutivos", () => {
  const turno = crearTurnero("A");
  assert.strictEqual(turno(), "A-1");
  assert.strictEqual(turno(), "A-2");
  assert.strictEqual(turno(), "A-3");
});
test("cada turnero es independiente", () => {
  const a = crearTurnero("A");
  const b = crearTurnero("B");
  a(); a();
  assert.strictEqual(b(), "B-1");
  assert.strictEqual(a(), "A-3");
});
