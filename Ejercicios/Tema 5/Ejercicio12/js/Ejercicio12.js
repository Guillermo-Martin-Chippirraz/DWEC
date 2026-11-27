function reloj(container) {
    let fecha = new Date();
    let horas = fecha.getHours().toString().length < 2 ? "0" + fecha.getHours() : fecha.getHours();
    let minutos = fecha.getMinutes().toString().length < 2 ? "0" + fecha.getMinutes() : fecha.getMinutes();;
    let segundos = fecha.getSeconds().toString().length < 2 ? "0" + fecha.getSeconds() : fecha.getSeconds();
    document.getElementById(container).innerText = horas + ":" + minutos + ":" + segundos;
}