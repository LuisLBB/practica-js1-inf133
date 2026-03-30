function crearPromesa() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Operación exitosa después de 3 segundos");
    }, 3000);
  });
}

console.log("Iniciando promesa...");

crearPromesa().then((mensaje) => {
  console.log(mensaje);
});