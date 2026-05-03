import { formulario } from '../../components/formulario.js'
export const home = () => {
  return `<div>
  <h1> El formulario </h1>
  ${formulario("Manuel")}
  </div>`;
}