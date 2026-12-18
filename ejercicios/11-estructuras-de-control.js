/*
  Ejercicio 11 — Estructuras de control en la cafetería (Clase 2)

  Practicás lo básico para tomar decisiones y repetir tareas, en 8 partes:
  A. if / else              E. Combinar && y ||
  B. else if                F. Bucle for
  C. Operador && (AND)      G. for + if (contar)
  D. Operador || (OR)       H. Bucle while

  Completá cada función donde dice "// Tu código acá".
  Para ejecutarlo: node ejercicios/11-estructuras-de-control.js
  Compará lo que aparece en la terminal con cada "// Esperado:".
*/

// ===================== A. IF / ELSE =====================
/*
  Si el café está a más de 70 grados, devolvé "Cuidado, está caliente".
  Si no, devolvé "Listo para tomar".
*/
function temperaturaCafe(grados) {
  // Tu código acá
}

console.log(temperaturaCafe(85)); // Esperado: Cuidado, está caliente
console.log(temperaturaCafe(60)); // Esperado: Listo para tomar

// ===================== B. ELSE IF =====================
/*
  Devolvé un saludo según la hora:
  - antes de las 12: "Buen día"
  - de 12 a 19: "Buenas tardes"
  - de 20 en adelante: "Buenas noches"
*/
function saludo(hora) {
  // Tu código acá
}

console.log(saludo(9)); // Esperado: Buen día
console.log(saludo(15)); // Esperado: Buenas tardes
console.log(saludo(21)); // Esperado: Buenas noches

// ===================== C. OPERADOR && (AND) =====================
/*
  La promo "café + medialuna" es solo para estudiantes Y con compras de $3000 o más.
  Devolvé true si se cumplen LAS DOS condiciones.
*/
function aplicaPromo(esEstudiante, total) {
  // Tu código acá
}

console.log(aplicaPromo(true, 3500)); // Esperado: true
console.log(aplicaPromo(true, 2000)); // Esperado: false
console.log(aplicaPromo(false, 5000)); // Esperado: false

// ===================== D. OPERADOR || (OR) =====================
/*
  La cafetería abre con horario especial el sábado O el domingo.
  Devolvé true si el día es "sábado" o "domingo".
*/
function esFinDeSemana(dia) {
  // Tu código acá
}

console.log(esFinDeSemana("sábado")); // Esperado: true
console.log(esFinDeSemana("domingo")); // Esperado: true
console.log(esFinDeSemana("lunes")); // Esperado: false

// ===================== E. COMBINAR && Y || =====================
/*
  El envío es gratis si el total es de $5000 o más, O si es cliente frecuente Y vive a menos de 2 km.
  Devolvé true o false.
  Pista: usá paréntesis para agrupar.
*/
function envioGratis(total, esFrecuente, distanciaKm) {
  // Tu código acá
}

console.log(envioGratis(6000, false, 10)); // Esperado: true
console.log(envioGratis(1000, true, 1)); // Esperado: true
console.log(envioGratis(1000, true, 5)); // Esperado: false

// ===================== F. BUCLE FOR =====================
/*
  Armá la tabla de precios de un producto para 1 a 5 unidades.
  Devolvé un array de textos así: "1 x $1500 = $1500", "2 x $1500 = $3000", ...
*/
function tablaDePrecios(precio) {
  // Tu código acá
}

console.log(tablaDePrecios(1500)); // Esperado: [ '1 x $1500 = $1500', '2 x $1500 = $3000', '3 x $1500 = $4500', '4 x $1500 = $6000', '5 x $1500 = $7500' ]

// ===================== G. FOR + IF (CONTAR) =====================
/*
  Recibís las ventas de la semana (un array de montos).
  Contá cuántos días se vendió $20000 o más. Usá un for clásico (con índice i).
*/
function diasBuenos(ventas) {
  // Tu código acá
}

console.log(diasBuenos([15000, 22000, 30000, 8000, 20000])); // Esperado: 3

// ===================== H. BUCLE WHILE =====================
/*
  Tenés cierta cantidad de café en gramos y cada día usás una cantidad fija.
  Usá un while para calcular cuántos días completos te alcanza el café.
  Ejemplo: 1000 g y 300 g por día → alcanza 3 días (quedan 100 g, que no alcanzan para otro día).
*/
function diasDeCafe(gramos, porDia) {
  // Tu código acá
}

console.log(diasDeCafe(1000, 300)); // Esperado: 3
console.log(diasDeCafe(500, 500)); // Esperado: 1
console.log(diasDeCafe(100, 250)); // Esperado: 0
