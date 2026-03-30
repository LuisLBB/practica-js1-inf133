function leerArchivo(callback) {
  setTimeout(() => {
    callback(null, "Contenido del archivo");
  }, 2000);
}

function leerArchivoPromesa() {
  return new Promise((resolve, reject) => {
    leerArchivo((error, datos) => {
      if (error) {
        reject(error);
      } else {
        resolve(datos);
      }
    });
  });
}

leerArchivoPromesa()
  .then((contenido) => {
    console.log("Resultado:", contenido);
  })
  .catch((error) => {
    console.error("Error:", error);
  });