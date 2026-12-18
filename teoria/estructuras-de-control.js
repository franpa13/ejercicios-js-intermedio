/*
  ============================================================
   ESTRUCTURAS DE CONTROL EN JAVASCRIPT — DESDE CERO
  ============================================================

  Hasta ahora, un programa hace una cosa después de la otra, de arriba
  hacia abajo. Las estructuras de control nos dejan:

    1. TOMAR DECISIONES  → hacer algo solo si se cumple una condición
                            (if, else, else if, switch)
    2. REPETIR TAREAS    → hacer algo muchas veces sin copiar el código
                            (for, for...of, while, do...while)

  Cómo usar este archivo:
    - Leelo de arriba hacia abajo.
    - Ejecutalo con:  node teoria/estructuras-de-control.js
    - Cambiá los valores de las variables y volvé a ejecutarlo para ver qué pasa.
*/

console.log("========== PARTE 1: CONDICIONES ==========");

/*
  ------------------------------------------------------------
  1.1 ¿QUÉ ES UNA CONDICIÓN?
  ------------------------------------------------------------
  Es una pregunta que se responde con SÍ o NO.
  En JavaScript, SÍ es `true` y NO es `false` (valores "booleanos").

  Para armar condiciones usamos operadores de COMPARACIÓN:

    ===   igual a                 5 === 5   → true
    !==   distinto de             5 !== 3   → true
    >     mayor que               5 > 3     → true
    <     menor que               5 < 3     → false
    >=    mayor o igual que       5 >= 5    → true
    <=    menor o igual que       3 <= 5    → true

  Ojo: usá siempre === (tres iguales) y no == (dos).
  El === compara el valor Y el tipo:  5 === "5" → false
*/

const precio = 2500;
console.log("¿El precio es mayor a 2000?", precio > 2000); // true
console.log("¿El precio es igual a 3000?", precio === 3000); // false

/*
  ------------------------------------------------------------
  1.2 IF: "si pasa esto, hacé aquello"
  ------------------------------------------------------------
  Estructura:

    if (condición) {
      // se ejecuta SOLO si la condición es true
    }
*/

const temperatura = 80;

if (temperatura > 70) {
  console.log("El café está muy caliente");
}

/*
  ------------------------------------------------------------
  1.3 IF / ELSE: "si pasa esto hacé A, si no, hacé B"
  ------------------------------------------------------------
  El bloque else se ejecuta cuando la condición es false.
  Siempre se ejecuta UNO de los dos bloques, nunca los dos.
*/

const stock = 0;

if (stock > 0) {
  console.log("Hay stock, podés vender");
} else {
  console.log("Sin stock, avisá al cliente");
}

/*
  ------------------------------------------------------------
  1.4 ELSE IF: varias opciones
  ------------------------------------------------------------
  Se revisan EN ORDEN, de arriba hacia abajo.
  Apenas una condición da true, se ejecuta ese bloque y se saltea el resto.
*/

const hora = 15;

if (hora < 12) {
  console.log("Buen día");
} else if (hora < 20) {
  console.log("Buenas tardes"); // ← entra acá, porque 15 no es < 12 pero sí es < 20
} else {
  console.log("Buenas noches");
}

/*
  ------------------------------------------------------------
  1.5 OPERADORES LÓGICOS: && (Y), || (O), ! (NO)
  ------------------------------------------------------------
  Sirven para unir o invertir condiciones.

  && (AND / "Y"): da true solo si LAS DOS condiciones son true.

      A       B       A && B
      true    true    true
      true    false   false
      false   true    false
      false   false   false

  || (OR / "O"): da true si AL MENOS UNA condición es true.

      A       B       A || B
      true    true    true
      true    false   true
      false   true    true
      false   false   false

  ! (NOT / "NO"): da vuelta el valor.   !true → false   !false → true
*/

const esEstudiante = true;
const total = 3500;

// Promo: solo para estudiantes Y con compras de $3000 o más
if (esEstudiante && total >= 3000) {
  console.log("Aplica la promo de estudiante");
}

const dia = "domingo";

// Horario especial: sábado O domingo
if (dia === "sábado" || dia === "domingo") {
  console.log("Hoy abrimos de 9 a 14");
}

const estaCerrado = false;

if (!estaCerrado) {
  console.log("La cafetería está abierta"); // !false es true
}

// Se pueden combinar. Usá paréntesis para que quede claro qué va junto:
const esFrecuente = true;
const distanciaKm = 1;

if (total >= 5000 || (esFrecuente && distanciaKm < 2)) {
  console.log("Envío gratis");
}

/*
  ------------------------------------------------------------
  1.6 SWITCH: comparar UNA variable contra muchos valores
  ------------------------------------------------------------
  Es una alternativa a muchos else if cuando comparás siempre la misma variable.
  - Cada `case` es un valor posible.
  - `break` corta el switch. Si lo olvidás, sigue ejecutando el case de abajo.
  - `default` es el "si no coincidió ninguno" (como el else).
*/

const tamanio = "mediano";

switch (tamanio) {
  case "chico":
    console.log("Precio: $1200");
    break;
  case "mediano":
    console.log("Precio: $1500");
    break;
  case "grande":
    console.log("Precio: $1800");
    break;
  default:
    console.log("Ese tamaño no existe");
}

/*
  ------------------------------------------------------------
  1.7 OPERADOR TERNARIO: un if/else en una sola línea
  ------------------------------------------------------------
    condición ? valorSiEsTrue : valorSiEsFalse
  Útil para elegir entre dos valores. Para cosas largas, usá if/else.
*/

const mensaje = stock > 0 ? "Disponible" : "Agotado";
console.log("Estado del producto:", mensaje);


console.log("\n========== PARTE 2: BUCLES ==========");

/*
  ------------------------------------------------------------
  2.1 ¿PARA QUÉ SIRVE UN BUCLE?
  ------------------------------------------------------------
  Imaginá que querés mostrar los números del 1 al 5. Sin bucles:

    console.log(1);
    console.log(2);
    console.log(3);
    ...

  ¿Y si fueran 1000? Un bucle REPITE un bloque de código mientras
  se cumpla una condición. Cada repetición se llama "iteración" o "vuelta".
*/

/*
  ------------------------------------------------------------
  2.2 FOR: cuando sabés cuántas veces repetir
  ------------------------------------------------------------
  Tiene 3 partes separadas por punto y coma:

    for (INICIO; CONDICIÓN; PASO) {
      // código que se repite
    }

    INICIO:    se ejecuta UNA vez al principio      → let i = 1
    CONDICIÓN: se revisa ANTES de cada vuelta       → i <= 5
               si es false, el bucle termina
    PASO:      se ejecuta al FINAL de cada vuelta   → i++  (suma 1 a i)

  Paso a paso del ejemplo:
    i = 1 → ¿1 <= 5? sí → muestra 1 → i pasa a 2
    i = 2 → ¿2 <= 5? sí → muestra 2 → i pasa a 3
    ...
    i = 6 → ¿6 <= 5? NO → termina
*/

console.log("-- for del 1 al 5 --");
for (let i = 1; i <= 5; i++) {
  console.log("Vuelta número", i);
}

// Se usa mucho para hacer cálculos repetidos:
console.log("-- Tabla de precios --");
const precioCafe = 1500;
for (let cantidad = 1; cantidad <= 3; cantidad++) {
  console.log(`${cantidad} café(s) = $${cantidad * precioCafe}`);
}

/*
  ------------------------------------------------------------
  2.3 RECORRER UN ARRAY CON FOR
  ------------------------------------------------------------
  Los arrays empiezan en la posición 0 y terminan en length - 1.
  Por eso el for arranca en 0 y la condición es i < array.length.
*/

const menu = ["Latte", "Americano", "Mocha"];

console.log("-- Recorrer el menú con for --");
for (let i = 0; i < menu.length; i++) {
  console.log(`Posición ${i}: ${menu[i]}`);
}

/*
  ------------------------------------------------------------
  2.4 FOR...OF: la forma corta de recorrer un array
  ------------------------------------------------------------
  Si no necesitás la posición (i), es más simple y más fácil de leer.
  En cada vuelta, la variable toma el valor del siguiente elemento.
*/

console.log("-- Recorrer el menú con for...of --");
for (const producto of menu) {
  console.log("Tenemos:", producto);
}

/*
  ------------------------------------------------------------
  2.5 BUCLE + CONDICIONAL: el combo más usado
  ------------------------------------------------------------
  Dentro de un bucle podés poner un if para filtrar, contar o sumar.
  Patrón "acumulador": una variable que empieza en 0 y va sumando.
*/

const ventas = [15000, 22000, 30000, 8000, 20000];
let diasBuenos = 0;   // contador
let totalSemana = 0;  // acumulador

for (const venta of ventas) {
  totalSemana += venta;      // es lo mismo que: totalSemana = totalSemana + venta
  if (venta >= 20000) {
    diasBuenos++;            // es lo mismo que: diasBuenos = diasBuenos + 1
  }
}

console.log("Total de la semana:", totalSemana); // 95000
console.log("Días con ventas de $20000 o más:", diasBuenos); // 3

/*
  ------------------------------------------------------------
  2.6 WHILE: cuando NO sabés cuántas veces repetir
  ------------------------------------------------------------
  Repite MIENTRAS la condición sea true. Se revisa antes de cada vuelta.

    while (condición) {
      // código que se repite
      // ¡algo acá adentro tiene que cambiar la condición!
    }

  Ejemplo: tengo 1000 g de café y uso 300 g por día.
  ¿Cuántos días me alcanza? No sé de antemano cuántas vueltas son.
*/

let gramos = 1000;
const porDia = 300;
let dias = 0;

while (gramos >= porDia) {
  gramos -= porDia; // gramos = gramos - porDia
  dias++;
}

console.log(`El café alcanza ${dias} días y sobran ${gramos} g`); // 3 días, sobran 100 g

/*
  ⚠️ CUIDADO CON EL BUCLE INFINITO
  Si la condición nunca se vuelve false, el programa no termina nunca:

    let x = 1;
    while (x > 0) {
      console.log(x); // x nunca cambia → se repite para siempre
    }

  Si te pasa, cortalo en la terminal con Ctrl + C.
*/

/*
  ------------------------------------------------------------
  2.7 DO...WHILE: se ejecuta al menos una vez
  ------------------------------------------------------------
  Igual que while, pero revisa la condición DESPUÉS de cada vuelta.
  Por eso el bloque se ejecuta como mínimo una vez, aunque la condición sea false.
*/

let intentos = 0;
do {
  intentos++;
  console.log("Intento de conexión número", intentos);
} while (intentos < 2);

/*
  ------------------------------------------------------------
  2.8 BREAK Y CONTINUE
  ------------------------------------------------------------
  break    → sale del bucle en ese momento.
  continue → saltea lo que queda de ESA vuelta y pasa a la siguiente.
*/

console.log("-- break: buscar el primer producto agotado --");
const stockPorProducto = [5, 3, 0, 8];
for (let i = 0; i < stockPorProducto.length; i++) {
  if (stockPorProducto[i] === 0) {
    console.log("Primer producto agotado en la posición", i);
    break; // ya lo encontramos, no hace falta seguir
  }
}

console.log("-- continue: mostrar solo los productos con stock --");
for (const cantidad of stockPorProducto) {
  if (cantidad === 0) {
    continue; // saltea este y sigue con el próximo
  }
  console.log("Hay", cantidad, "unidades");
}

/*
  ------------------------------------------------------------
  RESUMEN: ¿CUÁL USO?
  ------------------------------------------------------------
  Decidir entre dos caminos                    → if / else
  Decidir entre varios caminos                 → else if  (o switch si es una sola variable)
  Elegir entre dos valores en una línea        → ternario  ? :
  Unir condiciones                             → && (todas)  ||  (alguna)  ! (negar)

  Repetir una cantidad conocida de veces       → for
  Recorrer un array                            → for...of  (o for con i si necesitás la posición)
  Repetir sin saber cuántas veces              → while
  Repetir al menos una vez                     → do...while
  Salir antes / saltear una vuelta             → break / continue

  ------------------------------------------------------------
  AHORA PRACTICÁ
  ------------------------------------------------------------
  Abrí ejercicios/11-estructuras-de-control.js y resolvé las 8 partes.
*/
