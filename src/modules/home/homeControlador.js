// Importamos nuestro método del repositorio
import { enviarDatos } from '../../repositories/baseRepository.js';

export const homeControlador = () => {
  const formulario = document.querySelector('form');

  // Buena práctica: asegurarnos de que el formulario exista antes de añadir eventos
  if (!formulario) return;

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault(); 

    const nameInput = formulario.querySelector('#nombre');
    const emailInput = formulario.querySelector('#email');

    // Validate empty after trim
    if (!nameInput.value.trim() || !emailInput.value.trim()) {
      alert('Por favor, complete todos los campos.');
      nameInput.style.borderColor = emailInput.style.borderColor = 'red';
      return;
    }

    // No caracteres numéricos ni símbolos especiales para nombre
    if (/[0-9@#$%^&*+=~`{}|;:\",<>?]/.test(nameInput.value.trim())) {
      alert('El nombre solo puede contener letras, espacios, guiones y apóstrofes.');
      nameInput.style.borderColor = 'red';
      nameInput.focus();
      return;
    }

    // Validar formato del correo electrónico 
    const emailRegex = /.+@.+\..+/;
    if (!emailInput.value.trim().match(emailRegex)) {
      alert('Formato de correo electrónico inválido.');
      emailInput.style.borderColor = 'red';
      emailInput.focus();
      return;
    }

    // Reset borders
    nameInput.style.borderColor = emailInput.style.borderColor = '';

    // Extraemos la información
    const formData = new FormData(formulario);
    const data = Object.fromEntries(formData.entries());
    
    try {
      // Usamos el método reutilizable indicando a qué ruta (endpoint) enviarlo
      const respuestaServidor = await enviarDatos('/users', data);
      
      console.log("Respuesta procesada:", respuestaServidor);
      alert("¡Formulario enviado con éxito!");
      formulario.reset(); 
      
    } catch (error) {
      // Si la promesa falla (el error que relanzamos en el repositorio), cae aquí
      alert("Hubo un problema al enviar la información al servidor.");
    }
  });
};