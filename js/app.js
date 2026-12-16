// Secciones de la página: armar un pastel, postres y galería.
// Los textos y precios se cambian en datos.js; el carrito está en carrito.js
{
  $('tel').textContent = 'WhatsApp ' + NEGOCIO.telefono;
  $('tel').href = 'https://wa.me/' + NEGOCIO.whatsapp;
  $('whats').href = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(NEGOCIO.mensajeInfo)}`;
  $('fb').href = NEGOCIO.facebook;
  $('ig').href = NEGOCIO.instagram;

  /* ---------- Armar un pastel, paso a paso ---------- */
  // Pasos: 0 = invitación, 1 = relleno, 2 = diseño, 3 = detalles, 4 = agregado al carrito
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
  let paso = 0;
  let relleno = '';
  let referencia = ''; // pastel de la galería que le gustó al cliente
  let editando = null; // id del pastel del carrito que se está cambiando

  const dibujoDe = (nombre) => {
    const r = RELLENOS.find((x) => x.nombre === nombre);
    return r ? rebanada(r) : '';
  };
  const opcion = (tipo, grupo, valor) =>
    `<label class="ficha"><input type="${tipo}" name="${grupo}" value="${esc(valor)}">${esc(valor)}</label>`;

  $('muestra').innerHTML = [RELLENOS[1], RELLENOS[7], RELLENOS[2]].filter(Boolean).map(rebanada).join('');
  $('lista').innerHTML = RELLENOS.map(
    (r, i) =>
      `<button type="button" data-i="${i}" aria-pressed="false">${rebanada(r)}<span>${r.nombre}</span></button>`,
  ).join('');
  $('mezclas').innerHTML = RELLENOS.filter((r) => r.nombre !== 'Combinado')
    .map((r) => opcion('checkbox', 'mezcla', r.nombre))
    .join('');
  $('disenos').innerHTML = DISENOS.map((d) => opcion('radio', 'diseno', d)).join('');
  $('notaPersonas').textContent = `Mínimo ${NEGOCIO.minimoPersonas} personas en pasteles personalizados.`;

  const marcados = (grupo) => [...forma.querySelectorAll(`[name=${grupo}]:checked`)].map((c) => c.value);
  const marcarOpciones = (grupo, valores) =>
    forma.querySelectorAll(`[name=${grupo}]`).forEach((c) => (c.checked = valores.includes(c.value)));

  const leer = () => ({
    tipo: marcados('tipo')[0],
    tipoDiseno: marcados('diseno')[0] || '',
    referencia,
    diseno: $('diseno').value.trim(),
    foto: $('foto').checked,
    texto: $('texto').value.trim(),
    relleno,
    mezcla: marcados('mezcla').join(', '),
    personas: $('personas').value,
  });
  const escribir = (v) => {
    marcarOpciones('tipo', [v.tipo]);
    marcarOpciones('diseno', [v.tipoDiseno]);
    marcarOpciones('mezcla', v.mezcla.split(', '));
    relleno = v.relleno;
    referencia = v.referencia;
    $('foto').checked = v.foto;
    for (const c of ['diseno', 'texto', 'personas']) $(c).value = v[c];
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
    $('cajaReferencia').hidden = !propio || !referencia || paso === 4;
    $('referencia').textContent = referencia;
    $('cajaMezcla').hidden = relleno !== 'Combinado';
    $('elegidoDibujo').innerHTML = dibujoDe(relleno);
    $('elegidoNombre').textContent = relleno;
    $('lista')
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', RELLENOS[b.dataset.i].nombre === relleno));
    $('resumenPastel').innerHTML = [`Pastel: ${v.tipo}`, ...detalles(v)]
      .map((d) => {
        const i = d.indexOf(': ');
        return `<div><dt>${esc(d.slice(0, i))}</dt><dd>${esc(d.slice(i + 2))}</dd></div>`;
      })
      .join('');
    $('guardarPastel').textContent = editando ? 'Guardar cambios' : 'Agregar al carrito';
    $('cancelarPastel').textContent = editando ? 'Cancelar cambios' : 'Cancelar';
  };

  // Muestra un solo paso a la vez
  const irA = (n, mover = true) => {
    paso = n;
    $('invita').hidden = n !== 0;
    $('armador').hidden = n === 0;
    forma.hidden = n !== 2 && n !== 3;
    $('pasos').hidden = n === 4;
    $('cancelarPastel').hidden = n === 4;
    $('armador')
      .querySelectorAll('.paso')
      .forEach((p) => (p.hidden = Number(p.dataset.paso) !== n));
    $('pasos')
      .querySelectorAll('button')
      .forEach((b) => {
        const este = Number(b.dataset.ir);
        b.disabled = este > n; // solo se puede regresar
        b.classList.toggle('hecho', este < n);
        if (este === n) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
    pintarPastel();
    if (!mover) return;
    $('pastel').scrollIntoView();
    document.querySelector(`.paso[data-paso="${n}"] h2`)?.focus({ preventScroll: true });
  };

  const CAMPOS = ['mezcla', 'tipoDiseno', 'diseno', 'personas'];
  const limpiarErrores = () => CAMPOS.forEach((c) => marcar(c, ''));
  const empezar = (v = VACIO) => {
    limpiarErrores();
    escribir(v);
  };
  const cerrarArmador = () => {
    editando = null;
    empezar();
    irA(0);
  };

  const revisarDiseno = () => {
    const v = leer();
    const propio = v.tipo === 'Personalizado';
    const sinDiseno = propio && !v.diseno && !v.foto && !referencia;
    return validar({
      mezcla: relleno === 'Combinado' && marcados('mezcla').length < 2 ? 'Elige al menos dos rellenos.' : '',
      tipoDiseno: propio && !v.tipoDiseno ? 'Elige el tipo de diseño.' : '',
      diseno: sinDiseno ? 'Describe el diseño o marca que mandarás una foto.' : '',
    });
  };
  const revisarDetalles = () => {
    const n = Number($('personas').value);
    const mal = !Number.isInteger(n) || n < minimo();
    return validar({ personas: mal ? `Escribe un número entero, mínimo ${minimo()}.` : '' });
  };

  document.querySelectorAll('[data-armar]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      if (paso === 0 || paso === 4) {
        empezar();
        irA(1);
      } else irA(paso); // ya estaba armando uno: lo retoma donde iba
    }),
  );
  $('armador').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir]');
    if (b) irA(Number(b.dataset.ir));
  });
  $('lista').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    relleno = RELLENOS[b.dataset.i].nombre;
    marcar('mezcla', '');
    irA(2);
  });
  forma.addEventListener('input', (e) => {
    const t = e.target;
    if (t.name === 'tipo') {
      limpiarErrores();
    } else if (t.name === 'diseno') marcar('tipoDiseno', '');
    else if (t.name === 'mezcla') marcar('mezcla', '');
    else if (t.id === 'foto') marcar('diseno', '');
    else marcar(t.id, '');
    pintarPastel();
  });
  forma.addEventListener('click', (e) => {
    const b = e.target.closest('[data-suma]');
    if (!b) return;
    $('personas').value = Math.max(minimo(), (parseInt($('personas').value) || 0) + Number(b.dataset.suma));
    marcar('personas', '');
    pintarPastel();
  });
  $('quitarReferencia').onclick = () => {
    referencia = '';
    pintarPastel();
  };
  $('cancelarPastel').onclick = cerrarArmador;

  forma.addEventListener('submit', (e) => {
    e.preventDefault();
    if (paso === 2) {
      if (revisarDiseno()) irA(3);
      return;
    }
    if (!revisarDetalles()) return;
    const v = leer();
    const cambiaba = editando && CARRITO.contiene(editando);
    CARRITO.agregar(
      {
        id: cambiaba ? editando : undefined,
        nombre: `Pastel ${v.tipo.toLowerCase()}`,
        cantidad: 1,
        detalles: detalles(v),
        precio: null,
        pastel: v,
      },
      false,
    );
    if (cambiaba) {
      cerrarArmador();
      CARRITO.abrir();
      return;
    }
    editando = null;
    $('listoDibujo').innerHTML = dibujoDe(relleno);
    empezar();
    irA(4);
  });
  CARRITO.editarCon((p) => {
    editando = p.id;
    empezar(p.pastel);
    irA(2);
  });
  empezar();
  irA(0, false);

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

  const SEGUN = 'Precio según diseño y sabor';
  const precioDe = (p) => {
    if (p.precio) return `$${p.precio} c/u`;
    if (p.cotizar) return SEGUN;
    return p.porTamano ? 'Precio según el tamaño' : 'Precio por confirmar';
  };
  $('otros').innerHTML = POSTRES.map(
    (p, i) => `<article class="postre${p.sabores ? ' ancha' : ''}" data-i="${i}">
      ${p.foto ? `<img src="${esc(p.foto)}" alt="" loading="lazy">` : DIBUJOS[p.dibujo] || ''}
      <div><h3>${esc(p.nombre)}</h3><small>${precioDe(p)}${p.minimo ? `<br>Mínimo ${p.minimo} piezas` : ''}</small></div>
      ${sabores(p, i)}
      ${p.cotizar ? '<label class="diseno">¿Cómo los quieres? (opcional)<input maxlength="200" placeholder="Tema, colores o figuras"></label>' : ''}
      <p class="referencia" hidden><span>Parecidos a: <b></b></span><button type="button" data-sin-referencia>Quitar</button></p>
      <div class="agregar">
        <div class="cantidad" role="group" aria-label="Cantidad de ${esc(p.nombre)}">
          <button type="button" data-suma="-1" aria-label="Quitar uno">−</button>
          <output data-minimo="${p.minimo ?? 1}">${p.minimo ?? 1}</output>
          <button type="button" data-suma="1" aria-label="Agregar uno">+</button>
        </div>
        <button type="button" class="boton" data-agregar aria-label="Agregar ${esc(p.nombre)} al carrito">${p.cotizar ? 'Agregar para cotizar' : p.sabores ? 'Agregar al carrito' : 'Agregar'}</button>
      </div>
    </article>`,
  ).join('');
  $('toppings').innerHTML = MOJADITOS.toppings.map(([n, c], i) => ficha(`${n} +$${c}`, i)).join('');
  $('mojaPrecio').textContent = '$' + MOJADITOS.precio;

  $('galletaPrecio').textContent = GALLETA.precio ? '$' + GALLETA.precio : SEGUN;
  $('galletaPrecio').classList.toggle('pendiente', !GALLETA.precio);
  $('fotosGalleta').innerHTML = GALLETA.sabores
    .map(
      (s) => `<label><input type="radio" name="galleta" value="${esc(s.nombre)}">
        <span>${s.foto ? `<img src="${esc(s.foto)}" alt="" width="640" height="480" loading="lazy">` : DIBUJOS.galleta}<b>${esc(s.nombre)}</b></span></label>`,
    )
    .join('');
  $('fotosGalleta').addEventListener('change', () => marcar('saborGalleta', ''));
  const pintarGalleta = () =>
    ($('galletaTotal').textContent = GALLETA.precio
      ? 'Total: $' + GALLETA.precio * Number($('galletaCantidad').value)
      : '');

  const tops = () => elegidas($('toppings')).map((i) => MOJADITOS.toppings[i]);
  const precioMoja = () => MOJADITOS.precio + tops().reduce((s, t) => s + t[1], 0);
  const pintarMoja = () =>
    ($('mojaTotal').textContent = 'Total: $' + precioMoja() * Number($('mojaCantidad').value));
  // Diseño de la galería que se quiere copiar en un postre
  const referir = (tarjeta, nombre) => {
    tarjeta.dataset.referencia = nombre;
    tarjeta.querySelector('.referencia').hidden = !nombre;
    tarjeta.querySelector('.referencia b').textContent = nombre;
  };
  const disenoDe = (caja) => {
    const texto = caja.querySelector('.diseno input')?.value.trim();
    return texto && `Diseño: ${texto}`;
  };
  const reiniciar = (caja) => {
    if (caja.matches('article')) referir(caja, '');
    apagar(caja);
    const cantidad = caja.querySelector('output');
    cantidad.value = cantidad.dataset.minimo ?? 1;
    const diseno = caja.querySelector('.diseno input');
    if (diseno) diseno.value = '';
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
    if ('sinReferencia' in b.dataset) referir(tarjeta, '');
    if (b.dataset.suma) {
      const o = b.parentElement.querySelector('output');
      o.value = Math.min(99, Math.max(Number(o.dataset.minimo ?? 1), Number(o.value) + Number(b.dataset.suma)));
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
    if (b.id === 'galletaAgregar') {
      const sabor = $('fotosGalleta').querySelector(':checked');
      if (!validar({ saborGalleta: sabor ? '' : 'Elige un sabor.' })) return;
      CARRITO.agregar({
        nombre: 'Pastel de galleta',
        cantidad: Number($('galletaCantidad').value),
        detalles: [`Sabor: ${sabor.value}`, disenoDe($('galletas'))].filter(Boolean),
        precio: GALLETA.precio,
      });
      sabor.checked = false;
      reiniciar($('galletas'));
    }
    if ('agregar' in b.dataset) {
      const s = elegidas(tarjeta);
      if (p.sabores && !validar({ ['sabores' + tarjeta.dataset.i]: s.length ? '' : 'Elige un sabor.' }))
        return;
      CARRITO.agregar({
        nombre: p.nombre,
        cantidad: Number(tarjeta.querySelector('output').value),
        detalles: [
          s.length && `${s.length > 1 ? 'Sabores' : 'Sabor'}: ${s.join(', ')}`,
          disenoDe(tarjeta),
          tarjeta.dataset.referencia && `Parecidos a: ${tarjeta.dataset.referencia} (galería)`,
        ].filter(Boolean),
        precio: p.precio ?? null,
        minimo: p.minimo,
      });
      reiniciar(tarjeta);
    }
    pintarMoja();
    pintarGalleta();
  });
  pintarMoja();
  pintarGalleta();

  /* ---------- Galería ---------- */
  const ALBUMES = [
    { nombre: 'Pasteles', carpeta: 'realizados', fotos: REALIZADOS },
    { nombre: 'Cupcakes', carpeta: 'cups', fotos: CUPCAKES },
  ];
  let album = ALBUMES[0];
  let actual = 0;
  const mostrarAlbum = (i) => {
    album = ALBUMES[i];
    $('albumes')
      .querySelectorAll('button')
      .forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    $('galeria').classList.toggle('pareja', i > 0);
    $('galeria').innerHTML = album.fotos
      .map(
        (p, j) =>
          `<button type="button" data-i="${j}"><img src="${album.carpeta}/${p.foto}" alt="${esc(p.detalle)}" loading="lazy" decoding="async" style="object-position:50% ${p.enfoque}"><span>${esc(p.nombre)}</span></button>`,
      )
      .join('');
  };
  const ver = (i) => {
    actual = (i + album.fotos.length) % album.fotos.length;
    const p = album.fotos[actual];
    $('visorFoto').src = `${album.carpeta}/${p.foto}`;
    $('visorFoto').alt = p.detalle;
    $('visorNombre').textContent = p.nombre;
    $('parecido').textContent = album === ALBUMES[0] ? 'Quiero uno parecido' : 'Quiero unos parecidos';
  };
  $('albumes').innerHTML = ALBUMES.map((x, i) => ficha(x.nombre, i)).join('');
  $('albumes').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) mostrarAlbum(Number(b.dataset.v));
  });
  mostrarAlbum(0);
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
    const nombre = album.fotos[actual].nombre;
    $('visor').close();
    if (album !== ALBUMES[0]) {
      const tarjeta = document.querySelector(
        `#otros article[data-i="${POSTRES.findIndex((p) => p.nombre === album.nombre)}"]`,
      );
      referir(tarjeta, nombre);
      tarjeta.scrollIntoView();
      return;
    }
    if (paso === 0 || paso === 4) empezar();
    referencia = nombre;
    marcarOpciones('tipo', ['Personalizado']);
    marcar('diseno', '');
    irA(relleno ? 2 : 1);
  };
}
