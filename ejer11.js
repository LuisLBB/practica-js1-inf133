function paso1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Paso 1 completado");
    }, 1000);
  });
}

function paso2(mensaje) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mensaje + " -> Paso 2 completado");
    }, 1000);
  });
}

function paso3(mensaje) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mensaje + " -> Paso 3 completado");
    }, 1000);
  });
}

console.log("Iniciando proceso...");

paso1()
  .then((resultado1) => {
    console.log(resultado1);
    return paso2(resultado1);
  })
  .then((resultado2) => {
    console.log(resultado2);
    return paso3(resultado2);
  })
  .then((resultadoFinal) => {
    console.log(resultadoFinal);
  })
  .catch((error) => {
    console.error("Ocurrió un error:", error);
  });