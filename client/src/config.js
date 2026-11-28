// ─────────────────────────────────────────────
// DATOS DEL NEGOCIO — edita aquí y se actualiza toda la página
// ─────────────────────────────────────────────
export const NEGOCIO = {
  nombre:    'El Pollito Gus',
  whatsapp:  '521XXXXXXXXXX',            // 52 + 1 + 10 dígitos, sin espacios
  direccion: '[DIRECCIÓN DEL LOCAL]',
  horario:   '[HORARIO]',
};
export const waLink = (texto = '') =>
  `https://wa.me/${NEGOCIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
