import { formulario } from '../../components/formulario.js';

export const users = () => {
  return `
    <div>
      <h1>Crear Nuevo Usuario</h1>
      <div id="container-formulario">
        ${formulario("")} 
      </div>
      <br>
      <button onclick="window.location.hash = '#listUser'">Ver Lista de Usuarios</button>
    </div>
  `;
};