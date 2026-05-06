import { obtenerDatos, eliminarDatos } from '../../repositories/baseRepository.js';

export const deleteUserControlador = async () => {
  const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
  const id = urlParams.get('id');
  const textoInfo = document.getElementById('info-eliminar');
  const btnConfirmar = document.getElementById('confirmar-eliminacion');

  if (!id) return;

  // Mostramos qué estamos a punto de borrar
  try {
    const usuario = await obtenerDatos(`/users/${id}`);
    textoInfo.innerText = `Estás a punto de eliminar a: ${usuario.nombre} (${usuario.email})`;
  } catch (e) {
    textoInfo.innerText = "Usuario no encontrado";
  }

  btnConfirmar.addEventListener('click', async () => {
    const confirmarEliminacion = confirm('¿Deseas borrar este usuario?');

    if (!confirmarEliminacion) {
      console.log(`No se ha borrado el usuario con id: ${id}`);
      return;
    }

    try {
      await eliminarDatos('/users', id);
      console.log(`Se ha borrado el usuario con id: ${id}`);
      alert("Usuario eliminado");
      window.location.hash = '#/users-list';
    } catch (error) {
      alert("No se pudo eliminar");
    }
  });
};