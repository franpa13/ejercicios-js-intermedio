# Ejercicios de JavaScript — de básico a intermedio

10 ejercicios para practicar JavaScript con ejemplos de una cafetería: los primeros 6 son básicos y los últimos 4, intermedios. Hacelos en orden. Cada ejercicio tiene tests que te dicen si tu solución funciona.

## Cómo trabajar

1. Abrí un archivo de la carpeta `ejercicios/`. Arriba tiene el enunciado.
2. Escribí tu solución donde dice `// Tu código acá`.
3. Probalo en la terminal:

```bash
npm test -- tests/01-precio-con-iva.test.js
```

Si ves `✔` está bien. Si ves `✖`, leé el mensaje: te dice qué esperaba y qué recibió.

Para correr todos los tests juntos:

```bash
npm test
```

No hace falta instalar nada: solo Node 18 o superior (`node -v` para ver tu versión).

## Ejercicios

| # | Ejercicio | Nivel | Practicás |
| --- | --- | --- | --- |
| 01 | Precio con IVA | Básico | operadores, `return` |
| 02 | Precio del café según tamaño | Básico | `if / else` o `switch` |
| 03 | ¿Está abierto? | Básico | comparaciones, `&&` |
| 04 | Total de ventas del día | Básico | bucle `for`, acumulador |
| 05 | Contar productos caros | Básico | bucles, condicionales, contador |
| 06 | Describir un producto | Básico | objetos, template strings |
| 07 | Filtrar el menú | Intermedio | `filter`, `map` |
| 08 | Total del pedido | Intermedio | `reduce` |
| 09 | Clientes únicos | Intermedio | `Set` |
| 10 | Actualizar un producto | Intermedio | spread en objetos |

## Reglas

- Primero intentalo sola 15–20 minutos. Después podés buscar en [MDN](https://developer.mozilla.org/es/).
- Si usás IA, pedile que te **explique**, no que te lo resuelva.
- Hacé un commit por cada ejercicio terminado: `git commit -m "Ejercicio 01 resuelto"`.
