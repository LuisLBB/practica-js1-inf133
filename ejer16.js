function obtenerDatos() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Datos cargados");
    }, 2000);
  });
}

async function mostrarDatos() {
  try {
    const datos = await obtenerDatos();
    console.log("Resultado:", datos);
  } catch (error) {
    console.error("Error:", error);
  }
}

mostrarDatos();