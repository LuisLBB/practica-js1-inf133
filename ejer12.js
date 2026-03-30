function obtenerUsuario() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, nombre: "Luis" });
    }, 1000);
  });
}

function obtenerPedidos(usuarioId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Pedido 1", "Pedido 2"]);
    }, 1000);
  });
}

function obtenerDetalle(pedido) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ pedido, detalle: "Detalle del " + pedido });
    }, 1000);
  });
}

async function main() {
  try {
    const usuario = await obtenerUsuario();
    const pedidos = await obtenerPedidos(usuario.id);
    const detalle = await obtenerDetalle(pedidos[0]);

    console.log("Resultado final:", detalle);
  } catch (error) {
    console.error(error);
  }
}

main();