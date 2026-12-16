const ventas = require("./datos.js");

const PRODUCTOS = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Molino manual", precio: 120000 }
];

const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira"];

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log("Paso 1: Se definió enteroAleatorio, que generará un número entero entre un mínimo y un máximo para usar en clientes o cantidades.")

function elegirAlAzar(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

console.log("Paso 2: Se definió elegirAlAzar, que tomará un elemento al azar de una lista (como un producto con precio o una ciudad).")

function generarVentas(n) {
  const resultado = [];
  const totalClientes = Math.max(1, Math.floor(n / 3));



console.log("Paso 3: Se creó el arreglo vacío resultado y se calculó totalClientes (límite de clientes según n) antes de iniciar el ciclo.")


  for (let i = 0; i < n; i++) {
    const itemProducto = elegirAlAzar(PRODUCTOS);
    const numCliente = enteroAleatorio(1, totalClientes);
    const clienteFormateado = `C${String(numCliente).padStart(2, "0")}`;

    // console.log("Paso 4: Dentro del ciclo, ya se eligieron itemProducto, numCliente y clienteFormateado para armar la venta actual.")

    resultado.push({
      id: i + 1,
      fecha: "2026-09-01",
      cliente: clienteFormateado,
      producto: itemProducto.producto,
      ciudad: elegirAlAzar(CIUDADES),
      cantidad: enteroAleatorio(1, 5),
      precio: itemProducto.precio
    });
  }

  return resultado;
}

module.exports = { generarVentas };
console.log("quinto paso se coloca el numero de clientes que queremos generar (5): ",(generarVentas(5)))





//totalVendido, ventaMayor y totalPorCiudad 


function totalVendido(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    contador.pasos++; // Se suma 1 cada vez que se visita una venta
    total += venta.cantidad * venta.precio;
  }

  return total;
}

//const ventasGeneradas = generarVentas(5);
//const contadorTotal = { pasos: 0 };
//const total = totalVendido(ventasGeneradas, contadorTotal);

//console.log("Ventas generadas:", ventasGeneradas);
//console.log("Total vendido:", total);
//console.log("Pasos del contador:", contadorTotal.pasos);

// VENTA MAYOR --- 
function ventaMayor(ventas, contador) {
  if (ventas.length === 0) return null;

  let mayor = ventas[0];
  let montoMayor = mayor.cantidad * mayor.precio;

  for (let i = 1; i < ventas.length; i++) {
    contador.pasos++; // Se suma 1 por cada venta comparada contra la mayor actual
    const montoActual = ventas[i].cantidad * ventas[i].precio;

    if (montoActual > montoMayor) {
      mayor = ventas[i];
      montoMayor = montoActual;
    }
  }

  return mayor;
}


//--- Venta por ciudad --
function totalPorCiudad(ventas, contador) {
  const resumen = {};

  for (const venta of ventas) {
    contador.pasos++; // Se suma 1 cada vez que se visita una venta
    const monto = venta.cantidad * venta.precio;

    if (!resumen[venta.ciudad]) {
      resumen[venta.ciudad] = { cantidad: 0, valor: 0 };
    }

    resumen[venta.ciudad].cantidad += venta.cantidad;
    resumen[venta.ciudad].valor += monto;
  }

  return resumen;
}



const ventasGeneradas = generarVentas(9);

const contTotal = { pasos: 0 };
const total = totalVendido(ventasGeneradas, contTotal);
console.log("Total vendido:", total, "| Pasos:", contTotal.pasos);

const contMayor = { pasos: 0 };
const mayor = ventaMayor(ventasGeneradas, contMayor);
console.log("Venta mayor:", mayor, "| Pasos:", contMayor.pasos);

const contCiudad = { pasos: 0 };
const porCiudad = totalPorCiudad(ventasGeneradas, contCiudad);

for (const [ciudad, datos] of Object.entries(porCiudad)) {
  console.log(
    `ciudad (${ciudad.toLowerCase()}) cantidad (${datos.cantidad}) valor (${datos.valor})`
  );
}console.log("| Pasos:", contCiudad.pasos);


module.exports = {
  generarVentas,
  totalVendido,
  ventaMayor,
  totalPorCiudad,
};