const ventas = require("./datos.js");

//- Ejecuta una versión por ciclo y una a traves de un metodo, si da un resultado distinto, que traiga "DIFERENTE", de lo contratio "OK"
// ¿Cómo Daría Diferente? , si empezara el ciclo desde una ubicación distinta

function totalVendidoCiclo(ventas) {
  let suma = 0;
  for (const venta of ventas) {
    suma += venta.precio * venta.cantidad;
  }
  return suma;
}

function totalVendidoMetodo(ventas) {
  return ventas.reduce((acc, venta) => acc + venta.precio * venta.cantidad, 0);
}

const rTotalCiclo = totalVendidoCiclo(ventas);
const rTotalMetodo = totalVendidoMetodo(ventas);
console.log(   "Total vendido:", rTotalCiclo === rTotalMetodo ? "OK" : "DIFERENTE",
  `(${rTotalCiclo} vs ${rTotalMetodo})`
);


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

//--- como lo haría --- // 
function UnidadesPorProducto(ventas){
    const Resultados ={};
        for(let productos of ventas) {
            if (!Resultados[productos.producto]){
                Resultados[productos.producto] = 0
            }
            Resultados[productos.producto] += productos.cantidad;
        }
    
        return Resultados
    }
        console.log(UnidadesPorProducto(ventas))


        //-- Con Reduce--//
function unidadesPorProductoMetodo(ventas) {
  return ventas.reduce((acumulador, venta) => {
    const producto = venta.producto;
    acumulador[producto] = (acumulador[producto] || 0) + venta.cantidad;
    return acumulador;
  }, {});
}

console.log("Unidades por producto (método):", unidadesPorProductoMetodo(ventas));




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

const top3 = topProductosPorValor(ventas, 3);

// Con console.table:
console.table(top3);





