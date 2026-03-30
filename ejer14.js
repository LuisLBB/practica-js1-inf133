function obtenerDatosPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Datos obtenidos correctamente");
    }, 2000);
  });
}

function obtenerDatosCallback(callback) {
  obtenerDatosPromesa()
    .then((resultado) => callback(null, resultado))
    .catch((error) => callback(error, null));
}

obtenerDatosCallback((error, datos) => {
  if (error) {
    console.error("Error:", error);
  } else {
    console.log("Resultado:", datos);
  }
});