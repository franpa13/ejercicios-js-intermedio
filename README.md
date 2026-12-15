# Ejercicios de JavaScript — nivel intermedio

10 ejercicios para practicar JavaScript con ejemplos de una cafetería. Cada ejercicio tiene tests que te dicen si tu solución funciona.

## Cómo trabajar

1. Abrí un archivo de la carpeta `ejercicios/`. Arriba tiene el enunciado.
2. Escribí tu solución donde dice `// Tu código acá`.
3. Probalo en la terminal:

```bash
npm test -- tests/01-total-pedido.test.js
```

Si ves `✔` está bien. Si ves `✖`, leé el mensaje: te dice qué esperaba y qué recibió.

Para correr todos los tests juntos:

```bash
npm test
```

No hace falta instalar nada: solo Node 18 o superior (`node -v` para ver tu versión).

## Ejercicios

| # | Ejercicio | Practicás |
| --- | --- | --- |
| 01 | Total del pedido | `reduce`, condicionales |
| 02 | Filtrar el menú | `filter`, `map`, `sort` |
| 03 | Agrupar por categoría | `reduce` con objetos |
| 04 | Formatear precios | strings, `Intl.NumberFormat` o regex |
| 05 | Contar palabras de reseñas | strings, `split`, objetos como contadores |
| 06 | Clientes únicos | `Set`, spread |
| 07 | Actualizar un producto | spread, inmutabilidad |
| 08 | Generador de turnos | closures |
| 09 | Clase Carrito | clases y métodos |
| 10 | Pedidos asincrónicos | promesas, `async/await`, errores |

## Reglas

- Primero intentalo sola 15–20 minutos. Después podés buscar en [MDN](https://developer.mozilla.org/es/).
- Si usás IA, pedile que te **explique**, no que te lo resuelva.
- Hacé un commit por cada ejercicio terminado: `git commit -m "Ejercicio 01 resuelto"`.
