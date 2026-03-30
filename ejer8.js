function ejecutarCallback(callback) {
  console.log("Esperando 2 segundos...");
  setTimeout(callback, 2000);
}

function miFuncion() {
  console.log("Callback ejecutado después de 2 segundos");
}

ejecutarCallback(miFuncion);