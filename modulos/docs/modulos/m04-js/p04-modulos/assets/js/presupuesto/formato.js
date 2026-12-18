/* formato.js
   Práctica 4 · Paso 1.1. */

export function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }
  return `B/. ${valor.toFixed(2)}`;
}