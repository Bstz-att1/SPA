// Importaciones
import { initRouter } from './router/router'

window.addEventListener("hashchange", initRouter);
window.addEventListener('DOMContentLoaded', initRouter)