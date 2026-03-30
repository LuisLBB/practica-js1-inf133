function miFuncion(texto) {
  const conteo = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  const textoMin = texto.toLowerCase();

  for (let caracter of textoMin) {
    if (conteo.hasOwnProperty(caracter)) {
      conteo[caracter]++;
    }
  }
  return conteo;
}

let obj = miFuncion("paralelograma");

console.log("paralelograma")
console.log(obj); 