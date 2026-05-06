# Changelog

## Cambios realizados

### 1) Flujo de eliminación de usuario

#### Archivo: `src/router/routes.js`
- Se agregó una ruta compatible con el flujo actual de navegación por hash con query params:
  - `#deleteUser`
- Esta ruta apunta a:
  - `view: deleteUser`
  - `init: deleteUserControlador`

#### Archivo: `src/modules/users/deleteUserController.js`
- Se mantuvo la obtención dinámica del `id` desde la URL:
  - `const id = urlParams.get('id');`
- Se mantuvo la carga de información del usuario a eliminar (`nombre`, `email`) para mostrar contexto en pantalla.
- Se añadió confirmación explícita antes de eliminar:
  - `confirm('¿Deseas borrar este usuario?')`
- Se implementaron dos ramas:
  - **Si confirma**:
    - ejecuta `eliminarDatos('/users', id)`
    - muestra en consola:  
      `Se ha borrado el usuario con id: <id>`
    - muestra `alert("Usuario eliminado")`
    - redirige a `#/users-list`
  - **Si cancela**:
    - no elimina
    - muestra en consola:  
      `No se ha borrado el usuario con id: <id>`

#### Archivo: `src/modules/users/deleteUser.js`
- Se actualizó el botón **Cancelar** para volver al listado de usuarios:
  - de `#users` a `#/users-list`

---

### 2) Flujo de edición de usuario

#### Archivo: `src/modules/users/editUserController.js`
- Se mantuvo la obtención dinámica del `id` desde hash/query:
  - `const id = urlParams.get('id');`
- Se agregó confirmación antes de actualizar datos al enviar el formulario:
  - `confirm('¿Deseas editar el usuario con id: ${id}?')`
- Se implementaron dos ramas:
  - **Si confirma**:
    - muestra en consola:  
      `Se va a editar el usuario con id: <id>`
    - continúa con `actualizarDatos('/users', id, datosActualizados)`
    - mantiene el flujo existente de éxito (`alert`) y navegación.
  - **Si cancela**:
    - corta el flujo con `return`
    - no actualiza el usuario

---

## Resumen funcional

- El `id` de usuario se maneja dinámicamente en ambos procesos (editar y eliminar).
- Eliminación ahora requiere confirmación y deja trazabilidad en consola para ambos casos (confirmado/cancelado).
- Edición ahora requiere confirmación y deja trazabilidad en consola cuando se confirma.
- Se ajustó navegación de cancelación en eliminación hacia el listado de usuarios.

---

## Archivos modificados

- `src/router/routes.js`
- `src/modules/users/deleteUserController.js`
- `src/modules/users/deleteUser.js`
- `src/modules/users/editUserController.js`

## Archivo agregado

- `CHANGELOG.md`

---

### 3) Mejora visual profesional de la interfaz (UI/UX)

#### Archivo: `src/style.css`
- Se rediseñó la base visual para obtener una apariencia más **profesional, elegante y armónica**, manteniendo el enfoque dark theme.
- Se refinó la paleta de colores:
  - tonos oscuros más sobrios para fondo/superficies
  - acentos violeta/índigo menos agresivos
  - mejor coherencia entre bordes, estados hover y elementos interactivos.
- Se mejoró la tipografía y jerarquía visual:
  - ajustes en `font-family`, espaciado y escala de títulos/textos
  - mayor legibilidad en formularios, párrafos y tabla.
- Se suavizaron microinteracciones y transiciones:
  - hovers menos bruscos
  - reducción de efectos tipo “neón”
  - feedback visual más limpio en botones, links y campos.
- Se elevaron componentes principales:
  - **Sidebar**: estilo más limpio, mejor contraste y hover más sutil.
  - **Formularios**: campos y contenedores con profundidad moderada, foco accesible.
  - **Botones**: sistema más consistente para primario, éxito, peligro y cancelar.
  - **Tabla de usuarios**: mejor lectura de encabezados/celdas y hover más elegante.
- Se mantuvo soporte responsive y reducción de movimiento (`prefers-reduced-motion`), con mejor equilibrio visual general en desktop y móvil.

---

## Resumen funcional (incluye mejoras recientes)

- El `id` de usuario se maneja dinámicamente en ambos procesos (editar y eliminar).
- Eliminación ahora requiere confirmación y deja trazabilidad en consola para ambos casos (confirmado/cancelado).
- Edición ahora requiere confirmación y deja trazabilidad en consola cuando se confirma.
- Se ajustó navegación de cancelación en eliminación hacia el listado de usuarios.
- Se modernizó la capa visual completa para transmitir una experiencia de producto más profesional y consistente.

---

## Archivos modificados (actualizado)

- `src/router/routes.js`
- `src/modules/users/deleteUserController.js`
- `src/modules/users/deleteUser.js`
- `src/modules/users/editUserController.js`
- `src/style.css`

## Archivos agregados

- `CHANGELOG.md`
- `TODO.md`
