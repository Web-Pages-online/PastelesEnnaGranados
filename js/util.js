// Funciones de apoyo que usan los demás archivos
const $ = (id) => document.getElementById(id);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

const fechaMinima = () => {
  const d = new Date();
  d.setDate(d.getDate() + NEGOCIO.diasAnticipacion);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const fechaLarga = (v) =>
  new Date(v + 'T12:00').toLocaleDateString('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
const horaLarga = (v) => {
  const [h, m] = v.split(':');
  return `${h % 12 || 12}:${m} ${h < 12 ? 'a.m.' : 'p.m.'}`;
};

// Muestra (o quita, si no hay texto) un error debajo de un campo
const marcar = (id, texto) => {
  const el = $(id);
  const caja = el.closest('form > div, .paso > div') || el;
  caja.querySelector('.error')?.remove();
  el.removeAttribute('aria-invalid');
  el.removeAttribute('aria-describedby');
  if (!texto) return;
  const s = document.createElement('small');
  s.className = 'error';
  s.id = 'error-' + id;
  s.textContent = texto;
  caja.append(s);
  el.setAttribute('aria-invalid', 'true');
  el.setAttribute('aria-describedby', s.id);
};

// Recibe { idDelCampo: 'error o vacío' }, los muestra y enfoca el primero.
// Devuelve true si todo está bien.
const validar = (errores) => {
  let primero;
  for (const [id, texto] of Object.entries(errores)) {
    marcar(id, texto);
    if (texto) primero ??= $(id);
  }
  if (!primero) return true;
  (primero.matches('fieldset') ? primero.querySelector('input, button') : primero).focus();
  return false;
};
