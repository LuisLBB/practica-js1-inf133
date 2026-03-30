function obtenerUsuario() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, nombre: "Luis" }), 1000);
  });
}

function obtenerPedidos(usuarioId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Pedido1", "Pedido2"]), 1000);
  });
}

function obtenerDetalle(pedido) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ pedido, detalle: "Detalle de " + pedido }), 1000);
  });
}

async function main() {
  console.log("Inicio");

  try {
    const usuario = await obtenerUsuario();
    console.log(usuario);

    const pedidos = await obtenerPedidos(usuario.id);
    console.log(pedidos);

    const detalle = await obtenerDetalle(pedidos[0]);
    console.log(detalle);
  } catch (error) {
    console.error(error);
  }
}

main();