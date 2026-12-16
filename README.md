Diccionario de datos:
ID: Identifica la posición
Fecha: fecha de venta
Cliente: Código de cliente
Producto: Tipo de Cafe, origen y gramaje
Ciudad: Lugar a donde fué expedido
Cantidad: Lo que compraron según la ciudad
Precio: Valor del producto. 

Casos borde detectados:
Ciudad: se encuentran registradas misma ciudades, com diferencias en Letras Capital. 
Cantidad: registra una venta en 0
Cliente: Se repite 1 solo cliente y este puede generar confusión si se desea saber si un cliente repite compras 


En la función totalVendidoM - se tuvo que poner Que multiplicara el precio * cantidad.  

Al de verificar, en el apartado de colocar que las ciudades las reconiera así tuvieran Mayusculas o faltara acentuación.  

Al colocarle la constante ciudad = ventas.ciudad , en el If no es necesario poner la busqueda de resultado como venta.ciudad, solo mencionar a la variable constante que se definió "ciudad" 

En la función topProductosPorValor: es una función donde se establecen 2 parametros. ventas(el registro) K(la cantidad de registros que acomularará). 

Se genera primero una constante, que me ayudará a sumar las cantidades, const ingreso = venta.precio * venta.cantidad / este lo hara de manera ciclica en cada uno de los productos.

con esto definimos que la buscara, por producto, y me sumarán, las cantidades por los precios.  

Al momento de pedir la devolución: se le pide que haga un Map, para que identifique cada uno de los productos; sort para que lo ordene de mayor a menor y slice, que en conjunto con el acomulador, solo traerá 3 para así imprimir el Top 3 en ventas. 

En el reporte se pidío ayuda a la IA, dado a que estaba solicitando la valoración como COP, y este no imprimia el valor "$". 



Antes de medir, escribe en la bitácora tu predicción: si n se multiplica por 10, ¿cuánto se multiplica el número de operaciones de cada función? - No sabría responder a esto. 


