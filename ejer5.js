function miFuncion(cadena) {
    let invertida = cadena.split("").reverse().join("");
    return cadena == invertida;
}

let band1 = miFuncion("oruro");
console.log("Cadena a analizar: oruro");
console.log(band1);

let band2 = miFuncion("hola");
console.log("Cadena a analizar: hola");
console.log(band2);