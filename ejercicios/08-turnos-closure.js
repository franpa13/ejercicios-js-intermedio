/*
  Ejercicio 08 — Generador de turnos (closure)

  Creá una función `crearTurnero(prefijo)` que devuelva **otra función**. Cada vez que se llame a esa función, devuelve el siguiente turno.
  Ejemplo: `const turno = crearTurnero("A")` → `turno()` da `"A-1"`, después `"A-2"`, etc.
  Cada turnero lleva su propia cuenta.

  Probalo con: npm test -- tests/08-turnos-closure.test.js
*/

function crearTurnero(prefijo) {
  // Tu código acá
}

module.exports = { crearTurnero };
