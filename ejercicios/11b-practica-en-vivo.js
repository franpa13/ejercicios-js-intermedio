/*
  Práctica en vivo — Clase 2: estructuras de control

  10 ejercicios cortos, en el mismo formato del ejercicio 11.
  Van de más fácil a más difícil: resolvelos en orden.

  Completá cada función donde dice "// Tu código acá".
  Para ejecutarlo: node ejercicios/11b-practica-en-vivo.js
  Compará lo que aparece en la terminal con cada "// Esperado:".
*/

// ===================== 1. IF / ELSE =====================
/*
  Si la cantidad en stock es mayor a 0, devolvé "Disponible".
  Si no, devolvé "Agotado".
*/
function estadoStock(cantidad) {
  // Tu código acá
}

console.log(estadoStock(5)); // Esperado: Disponible
console.log(estadoStock(0)); // Esperado: Agotado

// ===================== 2. IF / ELSE + OPERADOR % =====================
/*
  Los números de mesa pares están en el patio y los impares, adentro.
  Devolvé "Patio" si el número es par o "Adentro" si es impar.
  Pista: el operador % da el resto de una división. Un número es par si numero % 2 === 0.
*/
function ubicacionMesa(numero) {
  // Tu código acá
}

console.log(ubicacionMesa(4)); // Esperado: Patio
console.log(ubicacionMesa(7)); // Esperado: Adentro

// ===================== 3. ELSE IF =====================
/*
  Devolvé el tamaño del vaso según los mililitros:
  - hasta 200 ml (inclusive): "chico"
  - hasta 350 ml (inclusive): "mediano"
  - más de 350 ml: "grande"
*/
function tamanioVaso(ml) {
  // Tu código acá
}

console.log(tamanioVaso(150)); // Esperado: chico
console.log(tamanioVaso(350)); // Esperado: mediano
console.log(tamanioVaso(500)); // Esperado: grande

// ===================== 4. OPERADOR && (AND) =====================
/*
  La cafetería puede abrir si son las 8 o más Y hay personal.
  Devolvé true o false.
*/
function puedeAbrir(hora, hayPersonal) {
  // Tu código acá
}

console.log(puedeAbrir(9, true)); // Esperado: true
console.log(puedeAbrir(7, true)); // Esperado: false
console.log(puedeAbrir(10, false)); // Esperado: false

// ===================== 5. OPERADOR || (OR) =====================
/*
  Se aceptan pagos en "efectivo", "tarjeta" o "mercadopago".
  Devolvé true si el método de pago es uno de esos tres.
*/
function aceptaPago(metodo) {
  // Tu código acá
}

console.log(aceptaPago("tarjeta")); // Esperado: true
console.log(aceptaPago("mercadopago")); // Esperado: true
console.log(aceptaPago("cheque")); // Esperado: false

// ===================== 6. COMBINAR && Y || =====================
/*
  Los martes hay descuento para jubilados (65 años o más) O estudiantes.
  Devolvé true si (es jubilado o estudiante) Y el día es "martes".
  Pista: usá paréntesis para agrupar el ||.
*/
function tieneDescuento(edad, esEstudiante, dia) {
  // Tu código acá
}

console.log(tieneDescuento(70, false, "martes")); // Esperado: true
console.log(tieneDescuento(20, true, "martes")); // Esperado: true
console.log(tieneDescuento(70, false, "lunes")); // Esperado: false
console.log(tieneDescuento(30, false, "martes")); // Esperado: false

// ===================== 7. BUCLE FOR =====================
/*
  Generá los turnos para atender clientes.
  Devolvé un array con "Turno 1", "Turno 2", ... hasta la cantidad que recibís.
*/
function generarTurnos(cantidad) {
  // Tu código acá
}

console.log(generarTurnos(3)); // Esperado: [ 'Turno 1', 'Turno 2', 'Turno 3' ]

// ===================== 8. FOR + IF (SUMAR) =====================
/*
  Recibís un array de propinas. Sumá solo las propinas de $500 o más.
*/
function sumarPropinasGrandes(propinas) {
  // Tu código acá
}

console.log(sumarPropinasGrandes([200, 500, 1000, 300, 700])); // Esperado: 2200

// ===================== 9. BUCLE WHILE =====================
/*
  Hacé una cuenta regresiva para abrir la cafetería.
  Devolvé un array con los números desde el que recibís hasta 1, y al final "¡Abrimos!".
  Ejemplo: 3 → [3, 2, 1, "¡Abrimos!"]
*/
function cuentaRegresiva(desde) {
  // Tu código acá
}

console.log(cuentaRegresiva(3)); // Esperado: [ 3, 2, 1, '¡Abrimos!' ]

// ===================== 10. WHILE (DESAFÍO) =====================
/*
  La cafetería ahorra una cantidad fija por semana para comprar una máquina de café.
  Usá un while para calcular cuántas semanas tarda en llegar (o pasar) la meta.
  Ejemplo: ahorra 25000 por semana y la meta es 100000 → 4 semanas.
*/
function semanasParaLaMeta(ahorroPorSemana, meta) {
  // Tu código acá
}

console.log(semanasParaLaMeta(25000, 100000)); // Esperado: 4
console.log(semanasParaLaMeta(30000, 100000)); // Esperado: 4
