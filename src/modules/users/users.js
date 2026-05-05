import { formulario } from '../../components/formulario.js';

export const users = () => {
  return `
    <div>
      <h1>Crear Nuevo Usuario</h1>
      <div id="container-formulario">
        ${formulario("")} 
      </div>
      <div class="module-actions">
        <button onclick="window.location.hash = '#/users-list'">Ver Lista de Usuarios</button>
      </div>
    </div>
  `;
};

