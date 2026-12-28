// shortcut: sin número hasta confirmar el WhatsApp de Valracol; luego 'https://wa.me/57XXXXXXXXXX'
const WA = 'https://wa.me/';

export const UNITS = { und: 'unidades', paq: 'paquetes', kg: 'kg', m: 'metros', rollos: 'rollos', serv: 'servicio' };

export const greeting = 'Hola, Valracol. Quiero cotizar.';

export const waUrl = (text) => `${WA}?text=${encodeURIComponent(text)}`;

const lines = (items) =>
  items.map((it, i) => `${i + 1}. ${it.desc} (${it.line}), ${it.qty} ${UNITS[it.unit] || it.unit}`).join('\n');

export const listMessage = (items) => `Hola, Valracol. Quiero cotizar:\n${lines(items)}`;

// Mensaje del formulario: la lista (si la hay) más los datos de contacto que se llenaron.
export function formMessage(data, items) {
  const head = items.length ? listMessage(items) : greeting;
  const rows = [
    ['Nombre', data.name],
    ['Empresa', data.company],
    ['Celular', data.phone],
    ['Correo', data.email],
    ['Lugar', data.place],
    ['Fecha', data.date],
    ['Comentarios', data.notes],
  ].filter(([, v]) => v && v.trim());
  return `${head}\n\nMis datos:\n${rows.map(([k, v]) => `${k}: ${v.trim()}`).join('\n')}`;
}
