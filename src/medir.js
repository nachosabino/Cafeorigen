

// En este usaremos un module.exports es para SACAR (exportar) algo desde el archivo actual hacia otro archivo.
// -- Ahora (generador.js → medir.js): Quien necesita las funciones (generarVentas, totalVendido, ventaMayor, totalPorCiudad) 
// primero generador.js tiene que "publicar" o exportar esas funciones usando


require("./generador.js")

const {
  generarVentas,
  totalVendido,
  ventaMayor,
  totalPorCiudad,
} = require("./generador.js");

function primeraVenta(ventas, contador) {
  contador.pasos += 1;
  return ventas[0];
}

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);

  const cPrimera = { pasos: 0 };
  const cTotal = { pasos: 0 };
  const cMayor = { pasos: 0 };
  const cCiudad = { pasos: 0 };

  primeraVenta(ventas, cPrimera);
  totalVendido(ventas, cTotal);
  ventaMayor(ventas, cMayor);
  totalPorCiudad(ventas, cCiudad);

  resultados.push({
    n,
    primeraVenta: cPrimera.pasos,
    totalVendido: cTotal.pasos,
    ventaMayor: cMayor.pasos,
    totalPorCiudad: cCiudad.pasos,
  });
}



console.table(resultados);