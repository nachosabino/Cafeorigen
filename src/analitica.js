const ventas = require("./datos.js");

//-- totalVendidoM, unidadesVendidasM y ventasPorCiudadM // 

function totalVendidoM(ventas){
    let suma = 0;
    for (let venta of ventas)
    { suma += venta.precio * venta.cantidad;}

    return suma;

}

console.log ("Total vendido: $", totalVendidoM(ventas));

function unidadesVendidasM(ventas){
    let suma = 0;
    for (let unidad of ventas)
    {suma += unidad.cantidad;}
return suma
}

console.log ("Unidades vendidas:", unidadesVendidasM(ventas));

function ventasPorCiudadM(ventas){
    const Resultado ={};

    for(let venta of ventas){
        if (!Resultado[venta.ciudad]){

            Resultado[venta.ciudad] = 0
        }
        Resultado[venta.ciudad] += venta.cantidad;
    }
    return Resultado;
}

console.log("La Cantidad vendida por ciudad:", ventasPorCiudadM(ventas));

// --- ventas por día ---
function ventasDelDia(ventas) {
  const porDia = {};

  for (const venta of ventas) {
    const dia = venta.fecha;

    if (!porDia[dia]) {
      porDia[dia] = {
        fecha: dia,
        cantidad: 0,
        valorTotal: 0,
      };
    }

    porDia[dia].cantidad += venta.cantidad;
    porDia[dia].valorTotal += venta.precio * venta.cantidad;
  }

  return Object.values(porDia).sort((a, b) => a.fecha.localeCompare(b.fecha));
}

const resumenDiasTabla = ventasDelDia(ventas).map((dia) => ({
  fecha: dia.fecha,
  cantidad: dia.cantidad,
  valorTotal: `$${dia.valorTotal.toLocaleString("es-CO")}`,
}));

console.table(resumenDiasTabla);