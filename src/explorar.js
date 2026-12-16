const ventas = require("./datos.js");

console.log ("Cantidad de Registro:", ventas.length);
console.log ("Primer Registro:", ventas [0]);
console.log ("Ultimo Registro:", ventas[ventas.length -1]);
console.log ("Propiedad producto:", ventas[4].producto);
console.table (ventas);