let miJSON = `{"idPedido":"faa-8444","pedidos":
[
{"idProducto":"info005","nombre":"Placa_Arduino_one","destPostal":"abarcable"},
{"idProducto":"info041","nombre":"Placa_Raspberry_3","destPostal":"No abarcable"},
{"idProducto":"gadget024","nombre":"usb_Multi_5puertos","destPostal":"abarcable"},
{"idProducto":"gadget331","nombre":"ventilador_usb","destPostal":"abarcable"},
{"idProducto":"kbook112","nombre":"PHP vs JS","destPostal":"No abarcable"}
]}`;

//Con el método estático parse(), paso la cadena de caracteres miJSON a un objeto
let obj = JSON.parse(miJSON);

//Con Object.entries() paso el objeto a un array de pares [clave, valor]
const arrayPedido = Object.entries(obj);

//Lo paso al constructor del map
const map = new Map(arrayPedido);

//Ahora bien, este map contiene dos entradas: el id del pedido y los pedidos como un array de objetos literales
//Sabiendo esto, declaro dos nuevas variables: la primera almacenará el id del pedido y el segundo será un map vacío
let idPedido = map.get("idPedido");
let mapProductos = new Map();

//Con un bucle for..of sobre el array de productos valor de la segunda entrada del map y una variable iterativa, hago las entradas del nuevo map
let N = 1;
for (let pedido of map.get("pedidos")) {
    mapProductos.set(`Producto${N}`, pedido);
    N++;
}

//A continuación, declaro y asigno una función que se llamará desde el HTML para
//generar la tabla
function generarTablaProductos(idContainer) {
    // Apertura de la tabla y primera columna fija
    let tabla = `<table border="1"><caption>Pedido ${idPedido}</caption><thead><tr><th>Producto</th>`;

    // Obtengo el primer objeto del Map dinámicamente
    const primerProducto = mapProductos.values().next().value;

    // Genero las cabeceras con las claves del objeto
    for (let clave in primerProducto) {
        tabla += `<th>${clave}</th>`;
    }

    tabla += "</tr></thead><tbody>";

    // Recorro cada par [clave, valor] del Map directamente
    for (let [producto, datosProducto] of mapProductos) {
        tabla += `<tr><td>${producto}</td>`;

        // Recorro los valores de las propiedades de cada producto concreto
        for (let atributo of Object.values(datosProducto)) {
            tabla += `<td>${atributo}</td>`;
        }

        tabla += "</tr>";
    }

    tabla += "</tbody></table>";

    document.getElementById(idContainer).innerHTML = tabla;
}