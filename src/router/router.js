import { routes } from "./routes.js";

const currentRoute = (path) => {
  path = path.slice(1);
  let match;
  for (const route of routes) {
    if (route.path === path) {
      match = route
    }
  }
  return match;
}

const render = async () => {
  const path = window.location.hash || "/#";
  let ruta = currentRoute(path);
  const container = document.querySelector('#app');
  let html = await ruta.view();
  
  // 1. PRIMERO inyecta el HTML en la pantalla
  container.innerHTML = html;
  
  // 2. LUEGO ejecuta el controlador para que ya pueda encontrar el formulario
  if (ruta) {
    ruta.init();
  }
}

export const initRouter = () => {
  render()
}