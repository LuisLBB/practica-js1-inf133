const arreglo = [10, 20, 30, 40, 50];
console.log("Arreglo original:", arreglo);
const [_, __, ...resto] = arreglo;
console.log("Resto de elementos:", resto);