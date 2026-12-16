//importe los datos 
const ventas = require("./datos.js");

// resumen general,
console.log("Resumen General: Se evidenciaron que hay 8 cliente, se presentan los totales vendidos, cantidades de cada producto, y cantidad por ciudad, así como el top 3 de productos vendidos.")

console.log ("Cantidad de Registro:", ventas.length);

///ventas por ciudad 

function TotalPorCiudad(ventas){
    const Resultado ={};

    for(let venta of ventas){

        // Normalizamos con .trim() y .toLowerCase() para agrupar "Medellín" y "medellín" juntos
        // Es algo que se repite por eso lo convertimos en constante
        const ciudad = venta.ciudad.trim().toLowerCase();

        if (!Resultado[ciudad]){

            Resultado[ciudad] = 0
        }
        Resultado[ciudad] += venta.cantidad;
    }
    return Resultado;
}

console.log("La Cantidad vendida por ciudad:", TotalPorCiudad(ventas));






//unidades por producto



function CantidadProducto(ventas){
    const Resultadoss ={};

    for(let venta of ventas){

        // Normalizamos con .trim() y .toLowerCase() para agrupar "Medellín" y "medellín" juntos
        // Es algo que se repite por eso lo convertimos en constante
        const producto = venta.producto.trim().toLowerCase();

        if (!Resultadoss[producto]){

            Resultadoss[producto] = 0
        }
        Resultadoss[producto] += venta.cantidad;
    }
    return Resultadoss;
}

console.log("Cantidad de cada producto:", CantidadProducto(ventas));





//top 3 de productos por valor.


function topProductosPorValor(ventas, k) {
  const acumulador = {};

  for (const venta of ventas) {
    const ingreso = venta.precio * venta.cantidad;
    acumulador[venta.producto] = (acumulador[venta.producto] || 0) + ingreso;
  }

  return Object.entries(acumulador)
    .map(([producto, total]) => ({ producto, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, k);
}

const top3 = topProductosPorValor(ventas, 3).map((item) => ({
  producto: item.producto,
  total:item.total.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }),
}));
// Con console.table:
console.table(top3);

