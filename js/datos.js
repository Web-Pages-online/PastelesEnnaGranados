/*
  DATOS EDITABLES DEL MENÚ
  Aquí se cambian el teléfono, las redes, los rellenos, las fotos, los postres y los precios.
  Cuida no borrar comillas, comas ni llaves.
*/

// Contacto y condiciones de los encargos
const NEGOCIO = {
  whatsapp: '529991739703',          // 52 (México) + número a 10 dígitos
  telefono: '999 173 9703',
  mensajeInfo: 'Hola, quiero información sobre sus pasteles y postres.',  // texto del botón verde de WhatsApp
  facebook: 'https://www.facebook.com/pastelesennagranados',
  instagram: 'https://www.instagram.com/pastelesennagranados',
  diasAnticipacion: 5,               // días mínimos para cualquier pedido
  minimoPersonas: 10                 // mínimo en pasteles personalizados
};

// Rellenos: pan, relleno y cubierta son los colores del dibujo; adorno es la figura de arriba
const RELLENOS = [
  {nombre:'3 leches',            pan:'#f7dc9c', relleno:'#fffaf0', cubierta:'#fffaf0', adorno:'crema'},
  {nombre:'Chocolate',           pan:'#8a4b2c', relleno:'#4a2013', cubierta:'#6b3420', adorno:'barra'},
  {nombre:'Oreo',                pan:'#5a4038', relleno:'#f5f1ec', cubierta:'#f5f1ec', adorno:'galleta', puntos:'#2b2220'},
  {nombre:'Coco',                pan:'#f9e6b8', relleno:'#ffffff', cubierta:'#ffffff', adorno:'coco',    puntos:'#e3d3b4'},
  {nombre:'Choconuez',           pan:'#9a5a35', relleno:'#5b2b1a', cubierta:'#c98a52', adorno:'nuez',    puntos:'#e8b877'},
  {nombre:'Helado de chocolate', pan:'#7a4028', relleno:'#b98162', cubierta:'#fbeed8', adorno:'helado'},
  {nombre:'Mazapán',             pan:'#f3cf8a', relleno:'#d9a45c', cubierta:'#ecc88d', adorno:'mazapan', puntos:'#a8713a'},
  {nombre:'Frutas',              pan:'#f8dc98', relleno:'#fff6e6', cubierta:'#fff6e6', adorno:'frutas',  puntos:'#d8283a'},
  {nombre:'Queso de bola',       pan:'#f6d58c', relleno:'#f7b23b', cubierta:'#fde9bd', adorno:'queso'},
  {nombre:'Combinado',           pan:'#f6d58c', relleno:'#f08a94', cubierta:'#6b3420', adorno:'corazon', relleno2:'#fff3dc'}
];

// Opciones de "Tipo de diseño" en los pasteles personalizados
const DISENOS = ['Infantil o personaje', 'XV años', 'Boda', 'Flores', 'Deportes', 'Otro'];

// Para agregar un pastel: guarda la foto en la carpeta "realizados" y copia una línea.
// La primera foto sale grande. "enfoque" es la parte que se ve en la miniatura (0% arriba, 100% abajo).
const REALIZADOS = [
  {foto:'xv-charro.jpg',   nombre:'XV años charro',            detalle:'Pastel de tres pisos rojo y blanco con rosas, sombrero charro, caballo y herradura dorados', enfoque:'40%'},
  {foto:'boda-flores.jpg', nombre:'Boda con flores blancas',   detalle:'Pastel blanco de tres pisos con rosas blancas, follaje y figura de dos novias', enfoque:'12%'},
  {foto:'sirena.jpg',      nombre:'Sirena',                    detalle:'Pastel rosa con colas de sirena, conchas, estrellas de mar y perlas', enfoque:'60%'},
  {foto:'futbol.jpg',      nombre:'Futbol',                    detalle:'Pastel de dos pisos blanco, verde y rojo con balones, copa dorada y futbolista', enfoque:'50%'},
  {foto:'hello-kitty.jpg', nombre:'Hello Kitty',               detalle:'Pastel rosa con Hello Kitty, arcos, estrellas y esferas', enfoque:'60%'},
  {foto:'xv-rosa.jpg',     nombre:'XV años La Bella y la Bestia', detalle:'Pastel blanco con una rosa roja, siluetas doradas y perlas', enfoque:'50%'},
  {foto:'disco.jpg',       nombre:'Fiesta disco',              detalle:'Pastel de dos pisos blanco y rosa con bola disco, grabadora y estrellas', enfoque:'45%'},
  {foto:'circo.jpg',       nombre:'Circo de Plim Plim',        detalle:'Pastel amarillo y azul con carpa de circo, globos y personajes', enfoque:'50%'},
  {foto:'minions.jpg',     nombre:'Minions',                   detalle:'Pastel amarillo con chorreado de chocolate, Minions y plátanos', enfoque:'50%'}
];

// Fotos de cupcakes: se guardan en la carpeta "cups" y funcionan igual que la lista de arriba
const CUPCAKES = [
  {foto:'mariposas.jpg',     nombre:'Mariposas',       detalle:'Cupcakes con crema lila, mariposas rosas y perlas', enfoque:'90%'},
  {foto:'plim-plim.jpg',     nombre:'Plim Plim',       detalle:'Cupcakes rojos, azules y amarillos con Plim Plim y chispas de colores', enfoque:'75%'},
  {foto:'remolinos.jpg',     nombre:'Rosa y menta',    detalle:'Cupcakes con remolinos de crema rosa y verde menta', enfoque:'50%'},
  {foto:'bluey.jpg',         nombre:'Bluey',           detalle:'Cupcakes con crema azul, chispas y personajes de Bluey, acomodados en forma de número', enfoque:'85%'},
  {foto:'cazamisterios.jpg', nombre:'Cazamisterios',   detalle:'Cupcakes morados y azules con figuras de Cazamisterios', enfoque:'50%'},
  {foto:'rauw.jpg',          nombre:'Rauw Alejandro',  detalle:'Cupcakes con crema azul, perlas plateadas y figuras de Rauw Alejandro', enfoque:'50%'}
];

// Mojaditos: precio base y costo extra de cada topping
const MOJADITOS = {
  precio: 40,
  toppings: [['Oreo',5],["M&M's",5],['Coco',5],['Mazapán',5],['Mamut',5],['Nutella',10],['Dulce de leche',10],['Cajeta',10]]
};

// Pastel de galleta. Se cotiza según diseño y sabor; si algún día tiene precio fijo, cambia null por el número.
// Si un sabor no tiene foto, se muestra un dibujo.
const GALLETA = {
  precio: null,
  sabores: [
    {nombre:'Chocolate',           foto:'galletas/chocolate.jpg'},
    {nombre:'3 leches',            foto:'galletas/tres-leches.jpg'},
    {nombre:'Combinado',           foto:'galletas/combinado.jpg'},
    // Imagen editada a partir de la foto de Chocolate: cambiar por una foto real cuando la haya
    {nombre:'Helado de chocolate', foto:'galletas/helado-chocolate.jpg'}
  ]
};

// Otros postres. Para poner precio por pieza, agrega solo el número, por ejemplo  precio:25
// Para usar una foto en lugar del dibujo, agrega por ejemplo  foto:'cups/remolinos.jpg'
// Con variosSabores:true el cliente puede marcar más de un sabor.
// Con cotizar:true el precio depende del diseño y el sabor: se pide el diseño y se cotiza por WhatsApp.
// Con porTamano:true se muestra que el precio depende del tamaño.
// Con minimo:6 no se pueden pedir menos de 6 piezas.
const POSTRES = [
  {nombre:'Cupcakes',           dibujo:'cupcake', foto:'cups/remolinos.jpg', cotizar:true, minimo:6, variosSabores:true, sabores:['Oreo','Coco','Chocolate','Nutella','Queso de bola','Mazapán','Cajeta','Dulce de leche']},
  {nombre:'Napolitano',         dibujo:'napolitano', precio:300},
  {nombre:'Pay de queso',       dibujo:'pay', precio:300},
  {nombre:'Pastel red velvet',  dibujo:'redvelvet', porTamano:true},
  {nombre:'Mostachón',          dibujo:'mostachon', porTamano:true}
];
