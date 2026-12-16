// Secciones de la página: formulario de pastel, postres y galería.
// Los textos y precios se cambian en datos.js; el carrito está en carrito.js
{
  $('tel').textContent = 'WhatsApp ' + NEGOCIO.telefono;
  $('tel').href = 'https://wa.me/' + NEGOCIO.whatsapp;
  $('fb').href = NEGOCIO.facebook;
  $('ig').href = NEGOCIO.instagram;

  /* ---------- Formulario de pastel ---------- */
  const VACIO = {
    tipo: 'Personalizado',
    tipoDiseno: '',
    referencia: '',
    diseno: '',
    foto: false,
    texto: '',
    relleno: '',
    mezcla: '',
    personas: NEGOCIO.minimoPersonas,
  };
  const forma = $('formaPastel');
  let referencia = ''; // pastel de la galería que le gustó al cliente
  let editando = null; // id del pastel del carrito que se está cambiando

  $('lista').innerHTML = RELLENOS.map(
    (r, i) =>
      `<button type="button" data-i="${i}" aria-pressed="false">${rebanada(r)}<span>${r.nombre}</span></button>`,
  ).join('');
  RELLENOS.forEach((r) => $('relleno').add(new Option(r.nombre, r.nombre)));
  $('disenos').innerHTML = DISENOS.map(
    (d) => `<label class="ficha"><input type="radio" name="diseno" value="${esc(d)}">${esc(d)}</label>`,
  ).join('');
  $('notaPersonas').textContent = `Mínimo ${NEGOCIO.minimoPersonas} personas en pasteles personalizados.`;

  const leer = () => ({
    tipo: forma.querySelector('[name=tipo]:checked').value,
    tipoDiseno: forma.querySelector('[name=diseno]:checked')?.value || '',
    referencia,
    diseno: $('diseno').value.trim(),
    foto: $('foto').checked,
    texto: $('texto').value.trim(),
    relleno: $('relleno').value,
    mezcla: $('mezcla').value.trim(),
    personas: $('personas').value,
  });
  const elegirTipo = (tipo) =>
    forma.querySelectorAll('[name=tipo]').forEach((r) => (r.checked = r.value === tipo));
  const escribir = (v) => {
    elegirTipo(v.tipo);
    forma.querySelectorAll('[name=diseno]').forEach((r) => (r.checked = r.value === v.tipoDiseno));
    referencia = v.referencia;
    $('foto').checked = v.foto;
    for (const c of ['diseno', 'texto', 'relleno', 'mezcla', 'personas']) $(c).value = v[c];
    pintarPastel();
  };
  const minimo = () => (leer().tipo === 'Personalizado' ? NEGOCIO.minimoPersonas : 1);

  const detalles = (v) => {
    const propio = v.tipo === 'Personalizado';
    const mezcla = v.relleno === 'Combinado' && v.mezcla ? ` (${v.mezcla})` : '';
    return [
      propio && v.tipoDiseno && `Tipo de diseño: ${v.tipoDiseno}`,
      propio && v.referencia && `Parecido a: ${v.referencia} (galería)`,
      propio && v.diseno && `Diseño: ${v.diseno}`,
      propio && v.foto && 'Foto de referencia: la mando por aquí',
      v.texto && `Texto en el pastel: ${v.texto}`,
      v.relleno && `Relleno: ${v.relleno}${mezcla}`,
      v.personas && `Personas: ${v.personas}`,
    ].filter(Boolean);
  };

  const pintarPastel = () => {
    const v = leer();
    const propio = v.tipo === 'Personalizado';
    forma.querySelectorAll('.solo').forEach((c) => (c.hidden = !propio));
    $('cajaReferencia').hidden = !propio || !referencia;
    $('referencia').textContent = referencia;
    $('cajaMezcla').hidden = v.relleno !== 'Combinado';
    document
      .querySelectorAll('#lista button')
      .forEach((b) => b.setAttribute('aria-pressed', RELLENOS[b.dataset.i].nombre === v.relleno));
    // Resumen que se ve al lado del formulario en computadora
    const r = RELLENOS.find((x) => x.nombre === v.relleno);
    $('vistaDibujo').innerHTML = r ? rebanada(r) : '';
    $('vistaDatos').innerHTML = [`Pastel: ${v.tipo}`, ...detalles(v)]
      .map((d) => {
        const i = d.indexOf(': ');
        return `<div><dt>${esc(d.slice(0, i))}</dt><dd>${esc(d.slice(i + 2))}</dd></div>`;
      })
      .join('');
    $('guardarPastel').textContent = editando ? 'Guardar cambios' : 'Agregar al carrito';
    $('cancelarEdicion').hidden = !editando;
  };

  const limpiarErrores = () =>
    ['tipoDiseno', 'diseno', 'relleno', 'mezcla', 'personas'].forEach((c) => marcar(c, ''));
  const terminar = () => {
    editando = null;
    limpiarErrores();
    escribir(VACIO);
  };

  $('lista').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const n = RELLENOS[b.dataset.i].nombre;
    $('relleno').value = $('relleno').value === n ? '' : n;
    marcar('relleno', '');
    pintarPastel();
  });
  forma.addEventListener('input', (e) => {
    const t = e.target;
    if (t.name === 'tipo') limpiarErrores();
    else if (t.name === 'diseno') marcar('tipoDiseno', '');
    else if (t.id === 'foto') marcar('diseno', '');
    else marcar(t.id, '');
    pintarPastel();
  });
  forma.addEventListener('click', (e) => {
    const b = e.target.closest('[data-paso]');
    if (!b) return;
    $('personas').value = Math.max(minimo(), (parseInt($('personas').value) || 0) + Number(b.dataset.paso));
    marcar('personas', '');
    pintarPastel();
  });
  $('quitarReferencia').onclick = () => {
    referencia = '';
    pintarPastel();
    $('diseno').focus();
  };
  $('cancelarEdicion').onclick = terminar;
  forma.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = leer();
    const propio = v.tipo === 'Personalizado';
    const n = Number(v.personas);
    const sinDiseno = propio && !v.diseno && !v.foto && !referencia;
    const bien = validar({
      tipoDiseno: propio && !v.tipoDiseno ? 'Elige el tipo de diseño.' : '',
      diseno: sinDiseno ? 'Describe el diseño o marca que mandarás una foto.' : '',
      relleno: v.relleno ? '' : 'Elige un relleno.',
      mezcla: v.relleno === 'Combinado' && !v.mezcla ? 'Escribe qué rellenos quieres combinar.' : '',
      personas: !Number.isInteger(n) || n < minimo() ? `Escribe un número entero, mínimo ${minimo()}.` : '',
    });
    if (!bien) return;
    CARRITO.agregar({
      id: editando && CARRITO.contiene(editando) ? editando : undefined,
      nombre: `Pastel ${v.tipo.toLowerCase()}`,
      cantidad: 1,
      detalles: detalles(v),
      precio: null,
      pastel: v,
    });
    terminar();
  });
  CARRITO.editarCon((p) => {
    editando = p.id;
    limpiarErrores();
    escribir(p.pastel);
    $('pastel').scrollIntoView();
  });
  terminar();

  /* ---------- Postres ---------- */
  const ficha = (texto, valor) =>
    `<button type="button" class="ficha" aria-pressed="false" data-v="${esc(valor)}">${esc(texto)}</button>`;
  const elegidas = (caja) => [...caja.querySelectorAll('.ficha[aria-pressed=true]')].map((b) => b.dataset.v);
  const apagar = (caja) =>
    caja.querySelectorAll('.ficha').forEach((f) => f.setAttribute('aria-pressed', 'false'));
  const sabores = (p, i) =>
    p.sabores
      ? `<fieldset id="sabores${i}">
          <legend>${p.variosSabores ? 'Elige uno o más sabores' : 'Elige el sabor'}</legend>
          <div class="fichas">${p.sabores.map((s) => ficha(s, s)).join('')}</div>
        </fieldset>`
      : '';

  $('otros').innerHTML = POSTRES.map(
    (p, i) => `<article class="postre${p.sabores ? ' ancha' : ''}" data-i="${i}">
      ${DIBUJOS[p.dibujo] || ''}
      <div><h3>${esc(p.nombre)}</h3><small>${p.precio ? `$${p.precio} c/u` : 'Precio por confirmar'}</small></div>
      ${sabores(p, i)}
      <div class="agregar">
        <div class="cantidad" role="group" aria-label="Cantidad de ${esc(p.nombre)}">
          <button type="button" data-suma="-1" aria-label="Quitar uno">−</button>
          <output>1</output>
          <button type="button" data-suma="1" aria-label="Agregar uno">+</button>
        </div>
        <button type="button" class="boton" data-agregar aria-label="Agregar ${esc(p.nombre)} al carrito">Agregar</button>
      </div>
    </article>`,
  ).join('');
  $('toppings').innerHTML = MOJADITOS.toppings.map(([n, c], i) => ficha(`${n} +$${c}`, i)).join('');
  $('mojaPrecio').textContent = '$' + MOJADITOS.precio;

  const tops = () => elegidas($('toppings')).map((i) => MOJADITOS.toppings[i]);
  const precioMoja = () => MOJADITOS.precio + tops().reduce((s, t) => s + t[1], 0);
  const pintarMoja = () =>
    ($('mojaTotal').textContent = 'Total: $' + precioMoja() * Number($('mojaCantidad').value));
  const reiniciar = (caja) => {
    apagar(caja);
    caja.querySelector('output').value = 1;
  };

  $('postres').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const tarjeta = b.closest('article');
    const p = tarjeta && POSTRES[tarjeta.dataset.i];
    if (b.classList.contains('ficha')) {
      const activa = b.getAttribute('aria-pressed') !== 'true';
      if (p && !p.variosSabores) apagar(tarjeta); // solo se permite un sabor
      b.setAttribute('aria-pressed', activa);
      if (p) marcar('sabores' + tarjeta.dataset.i, '');
    }
    if (b.dataset.suma) {
      const o = b.parentElement.querySelector('output');
      o.value = Math.min(99, Math.max(1, Number(o.value) + Number(b.dataset.suma)));
    }
    if (b.id === 'mojaAgregar') {
      const lista = tops()
        .map((t) => t[0])
        .join(', ');
      CARRITO.agregar({
        nombre: 'Mojaditos de 3 leches',
        cantidad: Number($('mojaCantidad').value),
        detalles: [lista ? `Topping en cada uno: ${lista}` : 'Sin topping extra'],
        precio: precioMoja(),
      });
      reiniciar($('mojaditos'));
    }
    if ('agregar' in b.dataset) {
      const s = elegidas(tarjeta);
      if (p.sabores && !validar({ ['sabores' + tarjeta.dataset.i]: s.length ? '' : 'Elige un sabor.' }))
        return;
      CARRITO.agregar({
        nombre: p.nombre,
        cantidad: Number(tarjeta.querySelector('output').value),
        detalles: s.length ? [`${s.length > 1 ? 'Sabores' : 'Sabor'}: ${s.join(', ')}`] : [],
        precio: p.precio ?? null,
      });
      reiniciar(tarjeta);
    }
    pintarMoja();
  });
  pintarMoja();

  /* ---------- Galería ---------- */
  $('galeria').innerHTML = REALIZADOS.map(
    (p, i) =>
      `<button type="button" data-i="${i}"><img src="realizados/${p.foto}" alt="${p.detalle}" loading="lazy" decoding="async" style="object-position:50% ${p.enfoque}"><span>${p.nombre}</span></button>`,
  ).join('');
  let actual = 0;
  const ver = (i) => {
    actual = (i + REALIZADOS.length) % REALIZADOS.length;
    const p = REALIZADOS[actual];
    $('visorFoto').src = 'realizados/' + p.foto;
    $('visorFoto').alt = p.detalle;
    $('visorNombre').textContent = p.nombre;
  };
  $('galeria').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      ver(+b.dataset.i);
      $('visor').showModal();
    }
  });
  $('anterior').onclick = () => ver(actual - 1);
  $('siguiente').onclick = () => ver(actual + 1);
  $('cerrar').onclick = () => $('visor').close();
  $('visor').addEventListener('click', (e) => {
    if (e.target === $('visor')) $('visor').close();
  });
  $('visor').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') ver(actual - 1);
    if (e.key === 'ArrowRight') ver(actual + 1);
  });
  $('parecido').onclick = () => {
    referencia = REALIZADOS[actual].nombre;
    elegirTipo('Personalizado');
    marcar('diseno', '');
    pintarPastel();
    $('visor').close();
    $('pastel').scrollIntoView();
  };
}
