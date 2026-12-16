// Carrito: guarda los productos, los muestra y arma el mensaje de WhatsApp.
// Cada producto: { id, nombre, cantidad, detalles: [texto], precio: número o null, minimo: piezas (opcional), pastel: datos del formulario }
const CARRITO = (() => {
  const CLAVE = 'carrito-enna';
  // Si cambian los precios o productos en datos.js, se descarta el carrito guardado
  const VERSION = JSON.stringify([MOJADITOS, GALLETA.precio, POSTRES, RELLENOS.map((r) => r.nombre)]);
  let productos = [];
  let alEditar = () => {};

  const cargar = () => {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE));
      productos = g?.version === VERSION && Array.isArray(g.productos) ? g.productos : [];
    } catch {}
  };
  cargar();

  const resumen = () => ({
    suma: productos.reduce((s, p) => s + (p.precio ?? 0) * p.cantidad, 0),
    pendientes: [...new Set(productos.filter((p) => p.precio == null).map((p) => p.nombre))],
  });

  const pintar = () => {
    $('cuenta').textContent = productos.reduce((s, p) => s + p.cantidad, 0);
    $('vacio').hidden = productos.length > 0;
    $('lleno').hidden = !productos.length;
    $('productos').innerHTML = productos
      .map(
        (p) => `<li data-id="${esc(p.id)}">
          <div class="fila"><b>${esc(p.nombre)}</b><span>${p.precio == null ? 'Por cotizar' : '$' + p.precio * p.cantidad}</span></div>
          <p>${p.detalles.map(esc).join('<br>')}</p>
          <div class="fila">
            <div class="cantidad" role="group" aria-label="Cantidad de ${esc(p.nombre)}">
              <button type="button" data-cambio="-1" aria-label="Quitar uno">−</button>
              <output>${p.cantidad}</output>
              <button type="button" data-cambio="1" aria-label="Agregar uno">+</button>
            </div>
            <div>
              ${p.pastel ? '<button type="button" class="texto" data-editar>Editar</button>' : ''}
              <button type="button" class="texto" data-quitar>Quitar</button>
            </div>
          </div>
        </li>`,
      )
      .join('');
    const { suma, pendientes } = resumen();
    $('total').textContent = suma
      ? `${pendientes.length ? 'Subtotal' : 'Total'}: $${suma}`
      : 'Total por cotizar';
    $('notaTotal').textContent = pendientes.length
      ? `Te cotizamos por WhatsApp: ${pendientes.join(', ')}.`
      : '';
  };

  const guardar = () => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ version: VERSION, productos }));
    } catch {}
    $('enviado').hidden = true;
    pintar();
  };

  let reloj;
  const avisar = (texto) => {
    $('mensajito').querySelector('span').textContent = texto;
    $('mensajito').classList.add('visible');
    clearTimeout(reloj);
    reloj = setTimeout(() => $('mensajito').classList.remove('visible'), 5000);
  };

  const abrir = () => {
    $('mensajito').classList.remove('visible');
    $('fecha').min = fechaMinima();
    if (!$('carrito').open) $('carrito').showModal();
  };
  const cerrar = () => $('carrito').close();

  const agregar = (nuevo, conAviso = true) => {
    const editado = productos.find((p) => p.id === nuevo.id);
    const repetido =
      !nuevo.pastel &&
      productos.find((p) => p.nombre === nuevo.nombre && p.detalles.join() === nuevo.detalles.join());
    if (editado) Object.assign(editado, nuevo, { cantidad: editado.cantidad });
    else if (repetido) repetido.cantidad = Math.min(99, repetido.cantidad + nuevo.cantidad);
    else productos.push({ ...nuevo, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) });
    guardar();
    if (conAviso) avisar(editado ? 'Cambios guardados' : `${nuevo.nombre}: agregado`);
  };

  const mensaje = () => {
    const { suma, pendientes } = resumen();
    const lineas = ['¡Hola! Quiero hacer este pedido:'];
    productos.forEach((p, i) => {
      lineas.push('', `*${i + 1}. ${p.nombre}* (cantidad: ${p.cantidad})`);
      lineas.push(...p.detalles.map((d) => '- ' + d));
      if (p.precio != null) lineas.push(`- Precio: $${p.precio * p.cantidad}`);
    });
    lineas.push('');
    if (suma) lineas.push(`${pendientes.length ? 'Subtotal' : 'Total'}: $${suma}`);
    if (pendientes.length) lineas.push(`Por cotizar: ${pendientes.join(', ')}`);
    lineas.push(
      '',
      `*Nombre:* ${$('nombre').value.trim()}`,
      `*Fecha:* ${fechaLarga($('fecha').value)}`,
      `*Hora:* ${horaLarga($('hora').value)}`,
    );
    const notas = $('notas').value.trim();
    if (notas) lineas.push(`*Comentarios:* ${notas}`);
    return lineas.join('\n');
  };

  $('productos').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const id = b.closest('li').dataset.id;
    const p = productos.find((x) => x.id === id);
    if (b.dataset.cambio) {
      p.cantidad = Math.min(99, Math.max(p.minimo ?? 1, p.cantidad + Number(b.dataset.cambio)));
      guardar();
      // La lista se vuelve a dibujar: regresa el foco al mismo botón
      document.querySelector(`#productos li[data-id="${id}"] [data-cambio="${b.dataset.cambio}"]`).focus();
    } else if ('quitar' in b.dataset) {
      productos = productos.filter((x) => x !== p);
      guardar();
      $('cerrarCarrito').focus();
    } else {
      cerrar();
      alEditar(p);
    }
  });

  $('formaPedido').addEventListener('input', (e) => {
    marcar(e.target.id, '');
    $('enviado').hidden = true;
  });
  $('formaPedido').addEventListener('submit', (e) => {
    e.preventDefault();
    const fecha = $('fecha').value;
    let errorFecha = '';
    if (!fecha) errorFecha = 'Elige la fecha.';
    else if (fecha < fechaMinima()) errorFecha = `La fecha más próxima es el ${fechaLarga(fechaMinima())}.`;
    const bien = validar({
      nombre: $('nombre').value.trim() ? '' : 'Escribe tu nombre y apellido.',
      fecha: errorFecha,
      hora: $('hora').value ? '' : 'Elige la hora.',
    });
    if (!bien) return;
    window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje())}`, '_blank');
    $('enviado').hidden = false;
  });

  // Si el carrito cambia en otra pestaña, se actualiza aquí también
  window.addEventListener('storage', (e) => {
    if (e.key !== CLAVE && e.key !== null) return;
    cargar();
    pintar();
  });
  $('vaciar').onclick = () => {
    if (!confirm('¿Vaciar todo el carrito?')) return;
    productos = [];
    guardar();
  };
  $('cerrarCarrito').onclick = cerrar;
  $('carrito').addEventListener('click', (e) => {
    const afuera = e.target === $('carrito') && e.clientX < $('carrito').getBoundingClientRect().left;
    if (afuera || e.target.closest('a')) cerrar();
  });
  document.querySelectorAll('[data-abrir-carrito]').forEach((b) => (b.onclick = abrir));
  $('notaFecha').textContent =
    `Todo es bajo pedido, con mínimo ${NEGOCIO.diasAnticipacion} días de anticipación.`;
  pintar();

  return {
    agregar,
    abrir,
    contiene: (id) => productos.some((p) => p.id === id),
    editarCon: (f) => (alEditar = f),
  };
})();
