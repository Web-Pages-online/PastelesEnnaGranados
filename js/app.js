// Funcionamiento de la página. Los textos y precios se cambian en datos.js
{
  const fresa = (x, y) =>
    `<path d="M${x - 12} ${y - 9}q12-8 24 0q0 15-12 22q-12-7-12-22z" fill="#d8283a"/><path d="M${x + 3} ${y - 13}q9 0 9 4q0 15-12 22q8-12 3-26z" fill="#a91626"/><path d="M${x - 10} ${y - 10}l5-6 5 3 5-4 5 7-10 4z" fill="#4f8a3a"/>`;
  const ADORNOS = {
    crema:
      '<path d="M78 42q-4-14 10-16q-2-12 12-18q4 10 10 14q8 4 3 10q10 8-2 14q-16 6-33-4z" fill="#fff"/><path d="M84 38q14 6 28-5M90 25q9 4 18-3" fill="none" stroke="#e5cfa8" stroke-width="3" stroke-linecap="round"/>',
    barra:
      '<g transform="rotate(-12 96 26)"><rect x="76" y="8" width="42" height="34" rx="3" fill="#3a170d"/><path d="M80 12h15v11H80zM99 12h15v11H99zM80 27h15v11H80zM99 27h15v11H99z" fill="#7a3d25"/></g>',
    galleta:
      '<circle cx="99" cy="25" r="20" fill="#f5f1ec"/><circle cx="94" cy="25" r="20" fill="#2b2220"/><circle cx="94" cy="25" r="14" fill="none" stroke="#6b5a54" stroke-width="2.500" stroke-dasharray="4 3"/><path d="M87 25h14M94 18v14" stroke="#8a7770" stroke-width="3" stroke-linecap="round"/>',
    coco: '<path d="M72 22a24 24 0 0 0 48 0z" fill="#6f3d22"/><path d="M98 46a24 24 0 0 0 22-24h-9q0 16-13 24z" fill="#4d2713"/><ellipse cx="96" cy="22" rx="24" ry="9" fill="#fff"/><ellipse cx="96" cy="23" rx="15" ry="5" fill="#e6d8c0"/>',
    nuez: '<ellipse cx="96" cy="26" rx="22" ry="17" fill="#c58446"/><path d="M96 43a22 17 0 0 0 0-34q10 17 0 34z" fill="#9c6029"/><path d="M96 10v32M84 17q8 4 2 10t2 10M108 17q-8 4-2 10t-2 10" fill="none" stroke="#744216" stroke-width="3" stroke-linecap="round"/>',
    helado:
      '<circle cx="96" cy="23" r="21" fill="#8a4b2f"/><path d="M96 44a21 21 0 0 0 12-38q6 24-12 38z" fill="#6b3420"/><path d="M74 33q6 10 12 4q6 9 13 2q7 7 18-6q2 14-21 15q-22 0-22-15z" fill="#8a4b2f"/><circle cx="97" cy="3" r="5" fill="#d8283a"/>',
    mazapan:
      '<path d="M72 22v12a24 10 0 0 0 48 0V22z" fill="#b98143"/><ellipse cx="96" cy="22" rx="24" ry="10" fill="#e5b876"/><path d="M96 27c-12-6-7-12 0-7c7-5 12 1 0 7z" fill="#c8202f"/>',
    frutas:
      '<circle cx="113" cy="31" r="10" fill="#3e4d96"/><circle cx="111" cy="28" r="3" fill="#8793cf"/><circle cx="76" cy="30" r="13" fill="#7a5527"/><circle cx="76" cy="30" r="11" fill="#8fbf3f"/><circle cx="76" cy="30" r="4" fill="#eef5c9"/>' +
      fresa(96, 24),
    queso:
      '<path d="M72 28a24 23 0 0 1 48 0q0 18-24 18t-24-18z" fill="#cf2230"/><path d="M96 6a24 23 0 0 1 24 22q0 18-24 18z" fill="#fbc64d"/><path d="M96 6v40" stroke="#ffe3a0" stroke-width="3"/><circle cx="106" cy="23" r="3.500" fill="#dd9a22"/><circle cx="104" cy="35" r="2.500" fill="#dd9a22"/>',
    corazon:
      '<path d="M96 46C64 28 74 4 96 17c22-13 32 11 0 29z" fill="#d8283a"/><path d="M96 46c32-18 22-42 0-29z" fill="#fff3dc"/>',
  };
  // Franja de la cara frontal entre dos alturas (0 arriba, 1 abajo)
  const capa = (a, b, c, x0 = 12, x1 = 156) => {
    const y = (x, t) => 60 - ((x - 12) / 144) * 8 + 58 * t;
    return `<path d="M${x0} ${y(x0, a)}L${x1} ${y(x1, a)}V${y(x1, b)}L${x0} ${y(x0, b)}z" fill="${c}"/>`;
  };
  const rebanada = (r) => {
    const pts = r.puntos
      ? [24, 41, 57, 74, 90, 108, 125, 143]
          .map(
            (x, i) =>
              `<circle cx="${x}" cy="${60 - (x - 12) / 18 + 58 * (i % 2 ? 0.47 : 0.57)}" r="3" fill="${r.puntos}"/>`,
          )
          .join('')
      : '';
    return `<svg viewBox="0 0 170 132" aria-hidden="true"><ellipse cx="85" cy="117" rx="82" ry="13" fill="#e9c48d"/><ellipse cx="85" cy="114" rx="82" ry="12" fill="#fff3da"/>
  ${capa(0, 1, r.pan)}${capa(0.4, 0.64, r.relleno)}${r.relleno2 ? capa(0.4, 0.64, r.relleno2, 84, 156) : ''}${pts}
  <path d="M12 60L112 30L156 52z" fill="${r.cubierta}"/>
  <path d="M12 60L156 52V64q-6 8-12 1t-13 1q-6 12-13 1t-14 1q-7 6-13 0t-14 2q-6 11-13 0t-14 1q-6 7-12 0t-13 1q-5 8-10 0t-7-4z" fill="${r.cubierta}"/><path d="M12 60L156 52" stroke="#000" stroke-opacity=".13" stroke-width="2"/>
  ${ADORNOS[r.adorno] || ''}</svg>`;
  };

  const $ = (id) => document.getElementById(id);
  const campos = ['nombre', 'fecha', 'hora', 'personas', 'relleno', 'mezcla', 'diseno'];
  const iso = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fechaMinima = () => {
    const d = new Date();
    d.setDate(d.getDate() + NEGOCIO.diasAnticipacion);
    return iso(d);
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

  $('lista').innerHTML = RELLENOS.map(
    (r, i) =>
      `<button type="button" data-i="${i}" aria-pressed="false">${rebanada(r)}<span>${r.nombre}</span></button>`,
  ).join('');
  RELLENOS.forEach((r) => $('relleno').add(new Option(r.nombre, r.nombre)));
  $('fecha').min = fechaMinima();
  $('personas').min = NEGOCIO.minimoPersonas;
  $('tel').textContent = 'WhatsApp ' + NEGOCIO.telefono;
  $('tel').href = 'https://wa.me/' + NEGOCIO.whatsapp;
  $('fb').href = NEGOCIO.facebook;
  $('ig').href = NEGOCIO.instagram;

  const mensaje = () => {
    const v = Object.fromEntries(campos.map((c) => [c, $(c).value.trim()]));
    const mezcla = v.relleno === 'Combinado' && v.mezcla ? ` (${v.mezcla})` : '';
    return [
      '¡Hola! Quiero cotizar un pastel:',
      '',
      `Nombre: ${v.nombre}`,
      `Fecha: ${v.fecha && fechaLarga(v.fecha)}`,
      `Hora: ${v.hora && horaLarga(v.hora)}`,
      `Tamaño: ${v.personas ? v.personas + ' personas' : ''}`,
      `Relleno: ${v.relleno}${mezcla}`,
      `Diseño: ${v.diseno}`,
    ].join('\n');
  };
  const pintar = () => {
    const r = $('relleno').value;
    document
      .querySelectorAll('#lista button')
      .forEach((b) => b.setAttribute('aria-pressed', RELLENOS[b.dataset.i].nombre === r));
    $('cajaMezcla').hidden = r !== 'Combinado';
    $('burbuja').textContent = mensaje();
  };
  const marcar = (c, texto) => {
    const el = $(c),
      caja = el.closest('form > div');
    caja.querySelector('.error')?.remove();
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-describedby');
    if (!texto) return;
    const s = document.createElement('small');
    s.className = 'error';
    s.id = 'error-' + c;
    s.textContent = texto;
    caja.append(s);
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', s.id);
  };
  const revisar = (c) => {
    const v = $(c).value.trim();
    if (c === 'mezcla')
      return $('relleno').value === 'Combinado' && !v ? 'Escribe qué rellenos quieres combinar.' : '';
    if (!v)
      return {
        nombre: 'Escribe tu nombre y apellido.',
        fecha: 'Elige la fecha.',
        hora: 'Elige la hora.',
        personas: 'Indica cuántas personas.',
        relleno: 'Elige un relleno.',
        diseno: 'Describe tu diseño o escribe «Envío foto».',
      }[c];
    if (c === 'fecha' && v < fechaMinima())
      return `Necesitamos mínimo ${NEGOCIO.diasAnticipacion} días de anticipación. Elige a partir del ${fechaLarga(fechaMinima())}.`;
    if (c === 'personas' && (+v < NEGOCIO.minimoPersonas || !Number.isInteger(+v)))
      return `El mínimo es de ${NEGOCIO.minimoPersonas} personas, en números enteros.`;
    return '';
  };

  $('lista').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const n = RELLENOS[b.dataset.i].nombre;
    $('relleno').value = $('relleno').value === n ? '' : n;
    marcar('relleno', '');
    pintar();
  });
  // Postres
  const plato =
    '<ellipse cx="85" cy="117" rx="82" ry="13" fill="#e9b9a8"/><ellipse cx="85" cy="114" rx="82" ry="12" fill="#fffdf8"/>';
  const dibujo = (s) => `<svg viewBox="0 0 170 132" aria-hidden="true">${s}</svg>`;
  const DIBUJOS = {
    cupcake: dibujo(
      plato +
        '<path d="M48 68h74l-11 48q-26 8-52 0z" fill="#c8202f"/><path d="M100 68h22l-11 48q-8 3-17 4z" fill="#8f1420"/><path d="M62 72l5 45M78 72l2 48M94 72l-2 48M108 72l-5 45" stroke="#f08a94" stroke-width="3"/><path d="M40 68q-6-18 14-22q-2-18 18-20q4-14 16-20q0 12 10 18q20 2 16 20q22 4 16 24q-45 13-90 0z" fill="#fff3dc"/><path d="M52 60q36 14 72-6M62 40q24 10 46-4" fill="none" stroke="#e3c08d" stroke-width="4" stroke-linecap="round"/><circle cx="87" cy="10" r="9" fill="#d8283a"/><circle cx="84" cy="7" r="2.500" fill="#f7a3ab"/>',
    ),
    galleta: dibujo(
      plato +
        '<path d="M24 50h122v64q-61 10-122 0z" fill="#fff3dc"/><path d="M24 62h122v11H24zM24 83h122v11H24zM24 103h122v10q-61 9-122 0z" fill="#b9773e"/><path d="M118 50h28v63q-13 3-28 4z" fill="#3d1d12" opacity=".12"/><ellipse cx="85" cy="50" rx="61" ry="15" fill="#fffaf0"/><g fill="#c98a4b" stroke="#8f5626" stroke-width="2"><ellipse cx="60" cy="40" rx="18" ry="13"/><ellipse cx="108" cy="41" rx="18" ry="13"/><ellipse cx="84" cy="32" rx="19" ry="14"/></g><path d="M77 30h.01M85 26h.01M92 32h.01M83 37h.01M52 40h.01M61 44h.01M106 45h.01M115 40h.01" stroke="#4a2013" stroke-width="5" stroke-linecap="round"/>',
    ),
    napolitano: dibujo(
      plato +
        '<ellipse cx="85" cy="110" rx="70" ry="10" fill="#b5651d"/><path d="M42 46h86l16 60q-59 14-118 0z" fill="#f6cf7a"/><path d="M112 46h16l16 60q-12 4-24 5z" fill="#dda94e"/><path d="M42 46q43 12 86 0l5 19q-5 9-11 1t-12 5q-5 20-12 3t-13 2q-6 12-13 0t-13-2q-6 15-12-2t-12-2-8-4z" fill="#b5651d"/><ellipse cx="85" cy="46" rx="43" ry="11" fill="#8f4612"/><path d="M60 44q14-6 32-5" stroke="#e0a05a" stroke-width="4" stroke-linecap="round" fill="none"/>',
    ),
    pay: dibujo(
      plato +
        '<path d="M12 60L156 52V110L12 118z" fill="#fbe3a0"/><path d="M12 106L156 98V110L12 118z" fill="#a9652f"/><path d="M12 60L112 30L156 52z" fill="#fff0c4"/><path d="M112 30l44 22v58l10-3V48L120 25z" fill="#b9773e"/><path d="M60 50q10-16 34-12q26-4 34 10q-4 8-12 6q-3 14-9 2q-10 2-14 2q-4 18-10 2q-20 0-23-10z" fill="#c8202f"/>' +
        fresa(96, 32),
    ),
    redvelvet: rebanada({ pan: '#a51a29', relleno: '#fff6ea', cubierta: '#fff6ea', adorno: 'corazon' }),
    mostachon: dibujo(
      plato +
        '<path d="M18 84q67 18 134 0v22q-67 18-134 0z" fill="#c08a52"/><path d="M34 99h.01M52 104h.01M70 102h.01M90 106h.01M108 101h.01M126 103h.01M140 96h.01" stroke="#6f4020" stroke-width="7" stroke-linecap="round"/><path d="M18 66q67-26 134 0v18q-8 10-16 2t-16 5-17 1-18 3-18-3-17 0-16-5-16-3z" fill="#fffaf0"/><ellipse cx="85" cy="64" rx="67" ry="15" fill="#fff"/>' +
        fresa(44, 58) +
        fresa(126, 58) +
        fresa(70, 50) +
        fresa(101, 50) +
        fresa(85, 62),
    ),
  };
  const ficha = (texto, valor) =>
    `<button type="button" class="ficha" aria-pressed="false" data-v="${valor}">${texto}</button>`;
  const elegidas = (caja) => [...caja.querySelectorAll('.ficha[aria-pressed=true]')].map((b) => b.dataset.v);
  const whats = (lineas) =>
    window.open(
      `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(lineas.filter(Boolean).join('\n'))}`,
      '_blank',
    );

  $('otros').innerHTML = POSTRES.map(
    (p, i) =>
      `<article class="postre${p.sabores ? ' ancha' : ''}">${DIBUJOS[p.dibujo] || ''}<h3>${p.nombre}</h3>${p.precio ? `<b>${p.precio}</b>` : ''}${p.sabores ? `<fieldset><legend>Sabores</legend><div class="fichas">${p.sabores.map((s) => ficha(s, s)).join('')}</div></fieldset>` : ''}<button type="button" class="boton" data-postre="${i}" aria-label="Pedir informes de ${p.nombre}">Pedir informes</button></article>`,
  ).join('');
  $('toppings').innerHTML = MOJADITOS.toppings
    .map(([n, c], i) => ficha(`${n.replace('&', '&amp;')} +$${c}`, i))
    .join('');
  $('mojaPrecio').textContent = '$' + MOJADITOS.precio;

  let cantidad = 1;
  const tops = () => elegidas($('toppings')).map((i) => MOJADITOS.toppings[i]);
  const totalMoja = () => cantidad * (MOJADITOS.precio + tops().reduce((s, t) => s + t[1], 0));
  const pintarMoja = () => {
    $('mojaCantidad').textContent = cantidad;
    $('mojaTotal').textContent = 'Total: $' + totalMoja();
  };
  $('postres').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('ficha'))
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    if (b.dataset.suma) cantidad = Math.max(1, cantidad + +b.dataset.suma);
    if (b.id === 'mojaPedir')
      whats([
        '¡Hola! Quiero pedir mojaditos de 3 leches:',
        `Cantidad: ${cantidad}`,
        `Topping${cantidad > 1 ? ' (en cada uno)' : ''}: ${
          tops()
            .map((t) => `${t[0]} (+$${t[1]})`)
            .join(', ') || 'sin topping extra'
        }`,
        `Total: $${totalMoja()}`,
        '¿Para cuándo podrían estar listos?',
      ]);
    if (b.dataset.postre) {
      const p = POSTRES[b.dataset.postre],
        s = elegidas(b.closest('article'));
      whats([
        `¡Hola! Me interesa: ${p.nombre}`,
        s.length ? `Sabores: ${s.join(', ')}` : '',
        '¿Me das precio y disponibilidad, por favor?',
      ]);
    }
    pintarMoja();
  });
  pintarMoja();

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
    const resto = $('diseno').value.replace(/^Parecido al pastel «[^»]*» de la galería\.\s*/, '');
    $('diseno').value = `Parecido al pastel «${REALIZADOS[actual].nombre}» de la galería. ${resto}`;
    marcar('diseno', '');
    pintar();
    $('visor').close();
    $('cotiza').scrollIntoView();
    $('nombre').focus({ preventScroll: true });
  };
  $('forma').addEventListener('input', (e) => {
    if (e.target.id) marcar(e.target.id, '');
    pintar();
  });
  $('forma').addEventListener('click', (e) => {
    const b = e.target.closest('[data-paso]');
    if (!b) return;
    $('personas').value = Math.max(
      NEGOCIO.minimoPersonas,
      (parseInt($('personas').value) || 0) + +b.dataset.paso,
    );
    marcar('personas', '');
    pintar();
  });
  $('forma').addEventListener('submit', (e) => {
    e.preventDefault();
    let primero;
    campos.forEach((c) => {
      const t = revisar(c);
      marcar(c, t);
      if (t) primero ??= $(c);
    });
    if (primero) return primero.focus();
    window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje())}`, '_blank');
  });
  pintar();
}
