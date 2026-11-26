function Ordenador(marca, modelo, memoriaRAM = 4, capacidadDiscoDuro = 512, pulgadasPantalla = 17) {
    this.marca = marca;
    this.modelo = modelo;
    this.memoriaRAM = memoriaRAM;
    this.capacidadDiscoDuro = capacidadDiscoDuro;
    this.pulgadasPantalla = pulgadasPantalla;
    this.toString = function() {
        return `Ordenador de marca ${marca} y modelo ${marca}` +
            ` con ${memoriaRAM} GB de memoria RAM y ${capacidadDiscoDuro} GB de ` +
            `capacidad de almacenamiento. La pantalla tiene ${pulgadasPantalla} pulgadas.`;
    }
}

function Portatil(marca, modelo, memoriaRAM = 4, capacidadDiscoDuro = 256, pulgadasPantalla = 13, autonomia = 5) {
    Ordenador.call(this, marca, modelo, memoriaRAM, capacidadDiscoDuro, pulgadasPantalla);
    this.autonomia = autonomia;
    this.toString = function() {
        return `Ordenador portátil de marca ${marca} y modelo ${modelo}` +
            ` con ${memoriaRAM} GB de memoria RAM y ${capacidadDiscoDuro} GB de ` +
            `capacidad de almacenamiento. La pantalla tiene ${pulgadasPantalla} pulgadas.` +
            `Tiene ${autonomia} horas de autonomía.`;
    }
}

let ordenador1 = new Ordenador("HP", "OmniStudio", 16, 512, 27);
let ordenador2 = new Ordenador("ASUS", "V500", 64);
let portatil1 = new Portatil("Lenovo", "LOQ 15i Gen 11", 16, 512, 15, 8);
let portatil2 = new Portatil("Apple", "MacBook Neo");

console.log(ordenador1.toString());
console.log(ordenador2.toString());
console.log(portatil1.toString());
console.log(portatil2.toString());