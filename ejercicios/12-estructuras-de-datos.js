/*
  Ejercicio 12 — Estructuras de datos en la cafetería (Clase 2)

  Repasás todas las estructuras de datos de JavaScript en 8 partes:
  A. Arrays            E. Set
  B. Objetos           F. Map
  C. Arrays de objetos G. Pila y cola (con arrays)
  D. Objetos anidados  H. JSON

  Completá cada función donde dice "// Tu código acá".
  Para ejecutarlo: node ejercicios/12-estructuras-de-datos.js
  Compará lo que aparece en la terminal con cada "// Esperado:".
  (Node puede mostrar los objetos largos en varias líneas: lo que importa son los valores.)
*/

// ===================== A. ARRAYS =====================
/*
  Recibís el menú como array de nombres.
  1. Agregá "Capuchino" al final.
  2. Agregá "Agua" al principio.
  3. Sacá el último elemento.
  4. Devolvé un objeto con: el menú final, la cantidad de productos y si incluye "Latte".
*/
function practicarArrays(menu) {
  // Tu código acá
}

console.log(practicarArrays(["Latte", "Americano", "Mocha"]));
// Esperado: { menu: [ 'Agua', 'Latte', 'Americano', 'Mocha' ], cantidad: 4, tieneLatte: true }

// ===================== B. OBJETOS =====================
/*
  Recibís un producto.
  1. Cambiá el precio a 2500.
  2. Agregá la propiedad "tamanio" con el valor "grande".
  3. Borrá la propiedad "codigo".
  4. Devolvé un array con las claves del objeto (Object.keys).
*/
function practicarObjetos(producto) {
  // Tu código acá
}

console.log(practicarObjetos({ nombre: "Latte", precio: 2200, codigo: "LT-01" }));
// Esperado: [ 'nombre', 'precio', 'tamanio' ]

// ===================== C. ARRAYS DE OBJETOS =====================
/*
  Recibís una lista de productos { nombre, precio }.
  Devolvé el nombre del producto más barato.
  Pista: podés ordenar una copia con sort o recorrer con un for.
*/
function productoMasBarato(productos) {
  // Tu código acá
}

console.log(productoMasBarato([
  { nombre: "Latte", precio: 2200 },
  { nombre: "Americano", precio: 1500 },
  { nombre: "Cheesecake", precio: 3500 },
]));
// Esperado: Americano

// ===================== D. OBJETOS ANIDADOS =====================
/*
  Recibís un pedido con un cliente (que tiene una dirección) y un array de items.
  Devolvé un texto así: "Pedido de Sofía para Belgrano 123: 2 productos" 
*/
function resumirPedido(pedido) {
  // Tu código acá
}

console.log(resumirPedido({
  cliente: { nombre: "Sofía", direccion: { calle: "Belgrano", numero: 123 } },
  items: [{ nombre: "Latte" }, { nombre: "Medialuna" }],
}));
// Esperado: Pedido de Sofía para Belgrano 123: 2 productos

// ===================== E. SET =====================
/*
  Recibís un array de categorías con repetidos.
  1. Creá un Set con ellas (se eliminan los repetidos).
  2. Agregá la categoría "bebida fría".
  3. Devolvé un objeto con: la cantidad de categorías (size), si tiene "postre" (has) y el Set convertido a array.
*/
function practicarSet(categorias) {
  // Tu código acá
}

console.log(practicarSet(["café", "postre", "café", "salado", "postre"]));
// Esperado: { cantidad: 4, tienePostre: true, lista: [ 'café', 'postre', 'salado', 'bebida fría' ] }

// ===================== F. MAP =====================
/*
  Usá un Map para manejar el stock: la clave es el producto y el valor, la cantidad.
  1. Cargá: "Latte" → 10, "Medialuna" → 24, "Brownie" → 0.
  2. Vendé 3 Latte (restale 3 con get y set).
  3. Borrá "Brownie" porque no hay stock.
  4. Devolvé un array de textos "producto: cantidad" recorriendo el Map con for...of.
*/
function practicarMap() {
  // Tu código acá
}

console.log(practicarMap());
// Esperado: [ 'Latte: 7', 'Medialuna: 24' ]

// ===================== G. PILA Y COLA =====================
/*
  Una COLA atiende en orden de llegada (el primero que entra, sale primero): push + shift.
  Una PILA saca lo último que entró (como una pila de tazas): push + pop.
  Recibís un array de clientes en orden de llegada.
  Devolvé un objeto con:
  - atendido: el primer cliente atendido si fuera una cola.
  - ultimaTaza: la taza que sacás de arriba si apilás "taza 1", "taza 2" y "taza 3".
*/
function practicarPilaYCola(clientes) {
  // Tu código acá
}

console.log(practicarPilaYCola(["Ana", "Sofía", "Juan"]));
// Esperado: { atendido: 'Ana', ultimaTaza: 'taza 3' }

// ===================== H. JSON =====================
/*
  Recibís un producto como objeto.
  1. Convertilo a texto JSON (JSON.stringify), como si lo mandaras a una API.
  2. Volvé a convertir ese texto en objeto (JSON.parse).
  3. Devolvé un objeto con: el texto, su tipo (typeof) y el nombre leído del objeto recuperado.
*/
function practicarJSON(producto) {
  // Tu código acá
}

console.log(practicarJSON({ nombre: "Latte", precio: 2200 }));
// Esperado: { texto: '{"nombre":"Latte","precio":2200}', tipo: 'string', nombre: 'Latte' }
