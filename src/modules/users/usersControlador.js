import { enviarDatos } from '../../repositories/baseRepository.js';

export const usersControlador = () => {
  const form = document.querySelector('form');
  const nameInput = document.getElementById('nombre');
  const emailInput = document.getElementById('email');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate empty after trim
    if (!nameInput.value.trim() || !emailInput.value.trim()) {
      alert('Por favor, complete todos los campos.');
      if (nameInput) nameInput.style.borderColor = 'red';
      if (emailInput) emailInput.style.borderColor = 'red';
      return;
    }

    // No caracteres numéricos ni símbolos especiales (solo letras, espacios, etc.)
    if (/[0-9@#$%^&*+=~`{}|;:\",<>?]/.test(nameInput.value.trim())) {
      alert('El nombre solo puede contener letras, espacios, guiones y apóstrofes.');
      if (nameInput) {
        nameInput.style.borderColor = 'red';
        nameInput.focus();
      }
      return;
    }

    // Validar formato del correo electrónico 
    const emailRegex = /.+@.+\..+/;
    if (!emailInput.value.trim().match(emailRegex)) {
      alert('Formato de correo electrónico inválido.');
      if (emailInput) {
        emailInput.style.borderColor = 'red';
        emailInput.focus();
      }
      return;
    }

    // Reset borders
    if (nameInput) nameInput.style.borderColor = '';
    if (emailInput) emailInput.style.borderColor = '';

    const newUser = {
      nombre: nameInput.value.trim(),
      email: emailInput.value.trim()
    };

    try {
      await enviarDatos('/users', newUser);
      alert('¡Usuario creado con éxito!');
      form.reset();
      // Redirigimos automáticamente a la lista para ver el cambio
      window.location.hash = '#/users-list';
    } catch (error) {
      alert('Error al guardar el usuario.');
    }
  });
};

