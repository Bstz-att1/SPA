export const formulario = (nombre) => {
  return `
    <form action="">
      <!-- Campo de texto para el nombre -->
      <label for="nombre">Nombre:</label>
      <input type="text" id="nombre" name="nombre" value="${nombre}">
      
      <!-- Campo de correo electrónico -->
      <label for="email">Correo electrónico:</label>
      <input type="email" id="email" name="email">
      
      <!-- Botón de envío -->
      <input type="submit" value="Enviar">
    </form>
  `;
};

