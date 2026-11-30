/**
 * Happy Paws — lógica de la tienda ficticia
 * ------------------------------------------
 * Este archivo no usa librerías. Hace cuatro trabajos:
 *   1. Pintar el catálogo a partir de la lista PRODUCTOS.
 *   2. Buscar y filtrar por categoría.
 *   3. Guardar favoritos y carrito en localStorage.
 *   4. Simular el formulario de contacto (no envía nada).
 *
 * El script está al final de index.html, pero esperamos a
 * DOMContentLoaded por si alguien lo mueve algún día a la cabecera.
 */

/** Claves con las que el navegador recuerda los datos de esta demostración. */
const CLAVE_CARRITO = "happyPawsCarrito";
const CLAVE_FAVORITOS = "happyPawsFavoritos";

/** Tope de unidades de un mismo producto, solo para que la demo no se desmadre. */
const MAXIMO_UNIDADES = 8;

/**
 * Nombres visibles de cada categoría.
 * La clave (arneses, collares…) es la que usa el filtro.
 */
const NOMBRES_CATEGORIA = {
  arneses: "Arneses",
  collares: "Collares",
  correas: "Correas",
  camas: "Camas",
  juguetes: "Juguetes",
  comederos: "Comederos"
};

/**
 * Color de cada categoría. Los nombres coinciden con las variables de styles.css.
 * Sirve para el punto de color de la tarjeta, no para tapar la fotografía.
 */
const COLOR_CATEGORIA = {
  arneses: "var(--rosa)",
  collares: "var(--lavanda)",
  correas: "var(--artico)",
  camas: "var(--amarillo)",
  juguetes: "var(--albaricoque)",
  comederos: "var(--vidrio)"
};

/**
 * Los doce productos. Esta lista es el único sitio que hay que editar
 * para cambiar nombre, descripción, precio o la ruta de la foto.
 *
 * El precio va en céntimos (2490 = 24,90 €) para que la suma
 * del carrito no falle por los decimales de JavaScript.
 *
 * foto es la ruta SIN extensión de la imagen principal. La página prueba,
 * en este orden, .jpg, .jpeg, .png y .webp.
 *
 * fotos es la galería de la ficha, también sin extensión.
 * Si no la escribes, se usan foto, foto-2 y foto-3.
 * Las rutas que no tengan archivo no crean miniaturas vacías.
 *
 * tallas: pon ["XS", "S", "M", "L"] solo si el accesorio se elige por talla.
 * colores: lista de { nombre, hex }. Con menos de dos colores no sale el selector.
 *
 * Para añadir otro producto:
 *   1. Copia un objeto de esta lista.
 *   2. Cambia id, nombre, categoria, precio, foto, alt y los textos.
 *   3. Guarda la fotografía en la carpeta de su categoría.
 *   4. Recarga la página. La ficha se abre en producto.html?id=el-id
 */
const TALLAS_PRENDA = ["XS", "S", "M", "L"];

const PRODUCTOS = [
  {
    id: "arnes-arcoiris",
    nombre: "Arnés Flores",
    categoria: "arneses",
    precio: 2490,
    foto: "assets/images/arneses/arnes-arcoiris",
    alt: "Fotografía del arnés Flores",
    descripcion: "Tres puntos de ajuste, forro suave y franjas de la tienda. Para perros que no se están quietos.",
    descripcionLarga: "El Arnés Flores reparte el tirón entre pecho y espalda para que el paseo no se convierta en un tira y afloja. El forro es amplio, las hebillas se abren con una mano y las franjas pastel se ven de lejos en el parque.",
    caracteristicas: ["Tres puntos de ajuste", "Forro suave en pecho y espalda", "Hebillas de apertura rápida", "Anilla trasera para la correa"],
    materiales: "Tejido exterior de nailon y forro de malla acolchada. Las hebillas son de plástico resistente.",
    cuidado: "Cierra las hebillas y lava el arnés a mano con agua fría. Déjalo secar al aire, lejos del radiador.",
    tallas: TALLAS_PRENDA,
    colores: [
      { nombre: "Rosa pastel", hex: "#FAC9D9" },
      { nombre: "Amarillo pastel", hex: "#FFF38A" }
    ]
  },
  {
    id: "arnes-nube",
    nombre: "Arnés Jardín de Rosas",
    categoria: "arneses",
    precio: 2950,
    foto: "assets/images/arneses/arnes-nube",
    alt: "Fotografía del arnés Jardín de Rosas",
    descripcion: "Chaleco mullido que se abrocha en la espalda y reparte el tirón en el pecho.",
    descripcionLarga: "El Arnés Jardín de Rosas parece un chaleco pequeño. Se abrocha en la espalda, así que no hay que perseguir hebillas por debajo del pecho, y el relleno reparte la presión cuando el perro decide saludar a todo el barrio.",
    caracteristicas: ["Cierre en la espalda", "Relleno mullido", "Panel de pecho ancho", "Reflectante discreto en el borde"],
    materiales: "Exterior de felpa corta y relleno de fibra hueca. El forro interior es de algodón suave.",
    cuidado: "Quita el pelo con un cepillo antes de lavarlo. Agua fría, jabón neutro y secado en plano.",
    tallas: TALLAS_PRENDA,
    colores: []
  },
  {
    id: "collar-campanita",
    nombre: "Collar Confetti",
    categoria: "collares",
    precio: 1290,
    foto: "assets/images/collares/collar-campanita",
    alt: "Fotografía del collar Confetti",
    descripcion: "Banda ancha de rosa pastel, hebilla de seguridad y una campana que suena bajito.",
    descripcionLarga: "El Collar Confetti avisa de que alguien pequeño se acerca, sin convertir la casa en un concierto. La banda es ancha para no marcar el cuello y la hebilla de seguridad se abre si el collar se engancha.",
    caracteristicas: ["Banda ancha", "Hebilla de seguridad", "Campana suave", "Anilla para la chapa"],
    materiales: "Cinta de poliéster y campana de aleación ligera. La hebilla es de plástico flexible.",
    cuidado: "Pasa un paño húmedo por la cinta y seca la campana para que no se quede agua dentro.",
    tallas: TALLAS_PRENDA,
    colores: [
      { nombre: "Rosa pastel", hex: "#FAC9D9" },
      { nombre: "Lila", hex: "#B4B5DF" }
    ]
  },
  {
    id: "collar-estrella",
    nombre: "Collar Primavera",
    categoria: "collares",
    precio: 1540,
    foto: "assets/images/collares/collar-estrella",
    alt: "Fotografía del collar Primavera",
    descripcion: "Cinta lila con dije de estrella. La tira aguanta el tirón y el cierre se abre con una mano.",
    descripcionLarga: "El Collar Primavera es la versión de diario: cinta lila, dije ligero y un cierre que se abre con una mano mientras con la otra sujetas la correa. El dije no cuelga tanto como para golpearse al correr.",
    caracteristicas: ["Dije de estrella ligero", "Cierre de una mano", "Cinta que no se retuerce", "Varios agujeros de ajuste"],
    materiales: "Cinta de nailon y dije metálico con borde redondeado.",
    cuidado: "Limpia el dije con un paño seco. Si la cinta se mancha, lávala a mano y déjala secar estirada.",
    tallas: TALLAS_PRENDA,
    colores: []
  },
  {
    id: "correa-paseo",
    nombre: "Correa Picnic",
    categoria: "correas",
    precio: 1890,
    foto: "assets/images/correas/correa-paseo",
    alt: "Fotografía de la correa Picnic",
    descripcion: "Un metro y medio, asa acolchada y mosquetón giratorio para que no haga nudos.",
    descripcionLarga: "La Correa Picnic mide un metro y medio, suficiente para oler farolas sin cruzar la calle. El asa va acolchada y el mosquetón gira para que la cinta no se enrolle alrededor de las patas.",
    caracteristicas: ["1,5 metros", "Asa acolchada", "Mosquetón giratorio", "Costuras dobles"],
    materiales: "Cinta de nailon trenzado y asa de neopreno. El mosquetón es de aleación ligera.",
    cuidado: "Si vuelve del parque hecha un poema, aclárala con agua y cuélgala del asa hasta que se seque.",
    tallas: TALLAS_PRENDA,
    colores: [
      { nombre: "Lila", hex: "#B4B5DF" },
      { nombre: "Azul ártico", hex: "#9DCCE4" }
    ]
  },
  {
    id: "correa-luna",
    nombre: "Correa Rosas Azules",
    categoria: "correas",
    precio: 2700,
    foto: "assets/images/correas/correa-luna",
    alt: "Fotografía de la correa Rosas Azules",
    descripcion: "Caja ligera, freno de botón y cinta de tres metros. La tapa lleva una luna dibujada.",
    descripcionLarga: "La Correa Rosas Azules guarda tres metros de cinta en una caja ligera. El botón frena en seco y un segundo botón deja la cinta fija. La luna de la tapa es solo un dibujo: no brilla de noche, para eso está la tira clara del borde.",
    caracteristicas: ["Cinta de 3 metros", "Freno de botón", "Bloqueo de longitud", "Caja ligera"],
    materiales: "Carcasa de plástico y cinta de nailon. El muelle interior es de acero.",
    cuidado: "No abras la carcasa. Limpia la cinta sacándola del todo, pásale un paño y deja que vuelva despacio.",
    tallas: TALLAS_PRENDA,
    colores: []
  },
  {
    id: "cama-donut",
    nombre: "Cama Donut Rosa",
    categoria: "camas",
    precio: 4500,
    foto: "assets/images/camas/cama-donut",
    alt: "Fotografía de la cama Donut Rosa",
    descripcion: "Borde alto para apoyar la cabeza y centro desenfundable. El agujero es el sitio premium.",
    descripcionLarga: "La Cama Donut Rosa tiene un borde alto donde apoyar la cabeza y un centro hundido que, según la mascota, es el único sitio válido de la casa. La funda se quita por una cremallera escondida en el borde.",
    caracteristicas: ["Borde alto", "Funda desenfundable", "Base antideslizante", "Relleno que recupera la forma"],
    materiales: "Funda de felpa y relleno de fibra. La base lleva unos puntos de goma para que no viaje por el salón.",
    cuidado: "Saca el relleno antes de lavar la funda. Programa suave, agua fría y secado al aire.",
    tallas: TALLAS_PRENDA,
    colores: [
      { nombre: "Rosa pastel", hex: "#FAC9D9" },
      { nombre: "Albaricoque", hex: "#F2AC86" }
    ]
  },
  {
    id: "cama-nube",
    nombre: "Cama Nube Lila",
    categoria: "camas",
    precio: 5290,
    foto: "assets/images/camas/cama-nube",
    alt: "Fotografía de la cama Nube Lila",
    descripcion: "Silueta de nube, base que no resbala y cojín reversible. Cabe junto al sofá.",
    descripcionLarga: "La Cama Nube Lila cabe en el hueco entre el sofá y la estantería. La silueta es baja, el cojín es reversible y la base no resbala cuando alguien salta desde el brazo del sofá.",
    caracteristicas: ["Silueta baja", "Cojín reversible", "Base antideslizante", "Funda lavable"],
    materiales: "Tejido suave por las dos caras del cojín y espuma recortada en la base.",
    cuidado: "Lava la funda del revés. No metas la espuma en la lavadora: airéala al sol un rato.",
    tallas: TALLAS_PRENDA,
    colores: []
  },
  {
    id: "pelota-sol",
    nombre: "Peluche Pulpo Rosa",
    categoria: "juguetes",
    precio: 850,
    foto: "assets/images/juguetes/pelota-sol",
    alt: "Fotografía del peluche Pulpo Rosa",
    descripcion: "Goma que rebota alto y una huella en relieve para morder con ganas.",
    descripcionLarga: "El Peluche Pulpo Rosa rebota más de lo que uno espera y vuelve con un sonido hueco muy satisfactorio. El relieve de la huella da algo que morder. No tiene tallas: es una pelota.",
    caracteristicas: ["Rebote alto", "Relieve para morder", "Flota en el agua", "Tamaño único"],
    materiales: "Goma natural tintada en amarillo.",
    cuidado: "Aclárala después del parque. Si se agrieta, retírala: una pelota rota no es un juguete.",
    tallas: [],
    colores: []
  },
  {
    id: "raton-mimi",
    nombre: "Juguete Lata de Soda",
    categoria: "juguetes",
    precio: 690,
    foto: "assets/images/juguetes/raton-mimi",
    alt: "Fotografía del juguete Lata de Soda",
    descripcion: "Tela suave, cola de cuerda y un sonajero minúsculo. Hecho para llevarlo en la boca.",
    descripcionLarga: "El Juguete Lata de Soda cabe en la boca de un gato y también en la de un perro pequeño que no entiende de especies. La cola es de cuerda y dentro hay un sonajero muy pequeño.",
    caracteristicas: ["Tela suave", "Cola de cuerda", "Sonajero interior", "Tamaño único"],
    materiales: "Algodón por fuera y relleno de fibra. El sonajero es una cápsula de plástico cerrada.",
    cuidado: "Lávalo a mano y déjalo secar del todo antes de devolverlo, sobre todo si el sonajero se ha mojado.",
    tallas: [],
    colores: []
  },
  {
    id: "comedero-doble",
    nombre: "Comedero Flores",
    categoria: "comederos",
    precio: 1990,
    foto: "assets/images/comederos/comedero-doble",
    alt: "Fotografía del comedero Flores",
    descripcion: "Dos cuencos inclinados, uno para el agua y otro para la comida. La base no se va de paseo.",
    descripcionLarga: "El Comedero Flores junta agua y comida en una base que no patina por la cocina. Los cuencos van inclinados para que no haga falta meter la cabeza entera, y se sueltan para lavarlos.",
    caracteristicas: ["Dos cuencos extraíbles", "Borde inclinado", "Base antideslizante", "Tamaño único"],
    materiales: "Cuencos de acero esmaltado y base de plástico con goma en el suelo.",
    cuidado: "Los cuencos van al lavavajillas. La base, mejor con una esponja, para que la goma no se endurezca.",
    tallas: [],
    colores: [
      { nombre: "Verde menta", hex: "#96DCCD" },
      { nombre: "Amarillo pastel", hex: "#FFF38A" }
    ]
  },
  {
    id: "bebedero-mini",
    nombre: "Comedero Doble Helado",
    categoria: "comederos",
    precio: 3450,
    foto: "assets/images/comederos/bebedero-mini",
    alt: "Fotografía del comedero Doble Helado",
    descripcion: "Fuente bajita con un chorrito continuo. El movimiento invita a beber más a menudo.",
    descripcionLarga: "El Comedero Doble Helado mueve el agua en un chorrito bajo. Hay mascotas que beben más si el agua se mueve. El filtro conviene cambiarlo de vez en cuando.",
    caracteristicas: ["Chorro continuo", "Altura baja", "Filtro incluido", "Cable corto"],
    materiales: "Depósito de plástico libre de BPA y bomba pequeña. El filtro es de carbón y espuma.",
    cuidado: "Vacía el depósito cada dos días, enjuaga la bomba y deja secar las piezas antes de montarla.",
    tallas: [],
    colores: []
  }
];

/* Si un producto no trae galería, se ofrecen tres huecos: la foto principal y dos más. */
PRODUCTOS.forEach((producto) => {
  if (!Array.isArray(producto.fotos) || producto.fotos.length === 0) {
    producto.fotos = [producto.foto, producto.foto + "-2", producto.foto + "-3"];
  }
  if (!Array.isArray(producto.tallas)) {
    producto.tallas = [];
  }
  if (!Array.isArray(producto.colores)) {
    producto.colores = [];
  }
  if (!Array.isArray(producto.caracteristicas)) {
    producto.caracteristicas = [];
  }
});

/** Formatos que acepta cada fotografía de producto o de banner. */
const EXTENSIONES_FOTO = ["jpg", "jpeg", "png", "webp"];

/** Los dos productos del pack del domingo. */
const PACK_DOMINGO = ["correa-paseo", "collar-campanita"];

/** Tres piezas de la fila «Nuestros favoritos», en el orden de la maqueta. */
const DESTACADOS = ["arnes-arcoiris", "correa-paseo", "comedero-doble"];

/** Memoria de la visita: filtros, favoritos y líneas del carrito. */
const estado = {
  categoria: "todas",
  busqueda: "",
  favoritos: [],
  carrito: [],
  retornoFoco: null
};

/** Temporizador del aviso flotante y del borrado en dos pasos. */
let temporizadorAviso = null;
let temporizadorBorrado = null;

/* =========================================================
   Arranque
   ========================================================= */

document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {
  retirarCarga();
  estado.favoritos = normalizarFavoritos(cargarJSON(CLAVE_FAVORITOS, []));
  estado.carrito = normalizarCarrito(cargarJSON(CLAVE_CARRITO, []));

  if (document.body.dataset.pagina === "ficha") {
    iniciarFicha();
    return;
  }

  leerConsulta();
  pintarCatalogo();
  pintarDestacados();
  pintarFavoritos();
  pintarCarrito();
  actualizarContadores();
  pintarPrecioPack();
  prepararBanners();
  prepararEventos();
}

/** Lee ?q= y ?categoria= cuando se llega desde la ficha o un enlace del pie. */
function leerConsulta() {
  const params = new URLSearchParams(window.location.search);
  const texto = params.get("q");
  const categoria = params.get("categoria");

  if (texto) {
    estado.busqueda = texto;
    const campo = document.querySelector("#campo-busqueda");
    if (campo) {
      campo.value = texto;
    }
  }
  if (categoria && (categoria === "todas" || NOMBRES_CATEGORIA[categoria])) {
    estado.categoria = categoria;
  }
}

/** Engancha un evento solo si ese elemento existe en la página actual. */
function al(selector, tipo, fn) {
  const nodo = document.querySelector(selector);
  if (nodo) {
    nodo.addEventListener(tipo, fn);
  }
}

/**
 * Un solo sitio para los clics, así no hay que enganchar
 * un escuchador distinto a cada tarjeta nueva.
 */
function prepararEventos() {
  al("#campo-busqueda", "input", alEscribirBusqueda);
  al(".buscador", "submit", alEnviarBusqueda);
  al("#btn-limpiar", "click", limpiarFiltros);
  al("#btn-ver-todo", "click", limpiarFiltros);
  al("#rejilla-productos", "click", alPulsarCatalogo);
  al("#rejilla-destacados", "click", (evento) => {
    alPulsarCatalogo(evento, "destacados");
  });
  al("#btn-buscar", "click", alternarBuscador);
  al("#lista-favoritos", "click", alPulsarFavoritos);
  al("#lista-carrito", "click", alPulsarCarrito);

  al("#btn-favoritos", "click", () => {
    abrirPanel(document.querySelector("#panel-favoritos"), document.querySelector("#btn-favoritos"));
  });
  al("#btn-carrito", "click", () => {
    abrirPanel(document.querySelector("#panel-carrito"), document.querySelector("#btn-carrito"));
  });
  al("#btn-menu", "click", alternarMenu);
  al("#btn-pack", "click", anadirPack);
  al("#btn-simular", "click", simularPedido);
  al("#btn-reiniciar", "click", pedirReinicio);
  al("#formulario-contacto", "submit", enviarFormulario);
  prepararZoomYLuz();

  document.querySelectorAll(".nav a").forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenu);
  });

  document.addEventListener("click", (evento) => {
    const filtro = evento.target.closest("[data-filtro]");
    if (filtro) {
      /* Las pastillas del catálogo ya están a la vista: no hace falta saltar. */
      const desplazar = !filtro.classList.contains("chip");
      aplicarFiltro(filtro.dataset.filtro, desplazar);
      return;
    }

    const cerrar = evento.target.closest("[data-cerrar]");
    if (cerrar && !cerrar.closest("#luz")) {
      const irAlCatalogo = cerrar.dataset.ir === "productos";
      cerrarPaneles(true);
      if (irAlCatalogo) {
        const destino = document.querySelector("#productos");
        if (destino) {
          destino.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.location.href = "index.html#productos";
        }
      }
    }

    const red = evento.target.closest("[data-red]");
    if (red) {
      avisar("El perfil de " + red.dataset.red + " se publicará pronto.");
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      if (cerrarLuz(true)) {
        return;
      }
      cerrarPaneles(true);
      cerrarMenu();
    }
    if (evento.key === "Tab") {
      atraparTabulador(evento);
    }
  });
}

/* =========================================================
   Catálogo, búsqueda y filtros
   ========================================================= */

/** Quita tildes para que "arnes" encuentre "Arnés". */
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buscarProducto(id) {
  return PRODUCTOS.find((producto) => producto.id === id);
}

/** Devuelve solo los productos que pasan la categoría y el texto escritos. */
function productosVisibles() {
  const texto = normalizar(estado.busqueda.trim());

  return PRODUCTOS.filter((producto) => {
    const coincideCategoria = estado.categoria === "todas" || producto.categoria === estado.categoria;
    const ficha = normalizar(producto.nombre + " " + producto.descripcion + " " + producto.categoria);
    const coincideTexto = texto === "" || ficha.includes(texto);
    return coincideCategoria && coincideTexto;
  });
}

function pintarCatalogo() {
  const lista = productosVisibles();
  const rejilla = document.querySelector("#rejilla-productos");
  const plantilla = document.querySelector("#plantilla-producto");
  if (!rejilla || !plantilla) {
    return;
  }

  rejilla.replaceChildren();

  lista.forEach((producto) => {
    const tarjeta = plantilla.content.firstElementChild.cloneNode(true);
    const esFavorito = estado.favoritos.includes(producto.id);
    const corazon = tarjeta.querySelector("[data-accion='favorito']");

    tarjeta.dataset.id = producto.id;
    tarjeta.style.setProperty("--acento", COLOR_CATEGORIA[producto.categoria]);
    ponerFoto(tarjeta.querySelector("img"), producto.foto, producto.alt);
    enlazarFicha(tarjeta, producto);
    tarjeta.querySelector(".tarjeta-cat").textContent = NOMBRES_CATEGORIA[producto.categoria];
    tarjeta.querySelector(".tarjeta-desc").textContent = producto.descripcion;
    tarjeta.querySelector(".precio").textContent = formatoPrecio(producto.precio);

    corazon.dataset.id = producto.id;
    corazon.setAttribute("aria-pressed", String(esFavorito));
    corazon.setAttribute(
      "aria-label",
      (esFavorito ? "Quitar de favoritos: " : "Añadir a favoritos: ") + producto.nombre
    );
    tarjeta.querySelector("[data-accion='anadir']").dataset.id = producto.id;
    tarjeta.querySelector("[data-accion='anadir']").setAttribute("aria-label", "Añadir " + producto.nombre + " al carrito");

    rejilla.append(tarjeta);
  });

  document.querySelector("#vacio-catalogo").hidden = lista.length > 0;
  escribirResumen(lista.length);
  marcarFiltros();
}

function pintarDestacados() {
  const rejilla = document.querySelector("#rejilla-destacados");
  const plantilla = document.querySelector("#plantilla-destacado");
  if (!rejilla || !plantilla) {
    return;
  }

  rejilla.replaceChildren();

  DESTACADOS.forEach((id) => {
    const producto = buscarProducto(id);
    if (!producto) {
      return;
    }
    const tarjeta = plantilla.content.firstElementChild.cloneNode(true);
    const esFavorito = estado.favoritos.includes(producto.id);
    const corazon = tarjeta.querySelector("[data-accion='favorito']");

    tarjeta.dataset.id = producto.id;
    ponerFoto(tarjeta.querySelector("img"), producto.foto, producto.alt);
    enlazarFicha(tarjeta, producto);
    tarjeta.querySelector(".precio").textContent = formatoPrecio(producto.precio);
    corazon.dataset.id = producto.id;
    corazon.setAttribute("aria-pressed", String(esFavorito));
    corazon.setAttribute(
      "aria-label",
      (esFavorito ? "Quitar de favoritos: " : "Añadir a favoritos: ") + producto.nombre
    );
    const anadir = tarjeta.querySelector("[data-accion='anadir']");
    anadir.dataset.id = producto.id;
    anadir.setAttribute("aria-label", "Añadir " + producto.nombre + " al carrito");
    rejilla.append(tarjeta);
  });
}

function rutaFicha(id) {
  return "producto.html?id=" + encodeURIComponent(id);
}

function enlazarFicha(tarjeta, producto) {
  const href = rutaFicha(producto.id);
  const foto = tarjeta.querySelector(".enlace-ficha");
  const nombre = tarjeta.querySelector(".enlace-nombre");
  if (foto) {
    foto.href = href;
    foto.setAttribute("aria-label", "Ver la ficha de " + producto.nombre);
  }
  if (nombre) {
    nombre.href = href;
    nombre.textContent = producto.nombre;
  }
}

function escribirResumen(cantidad) {
  const resumen = document.querySelector("#resumen-catalogo");
  if (!resumen) {
    return;
  }
  const nombreCantidad = cantidad === 1 ? "1 accesorio" : cantidad + " accesorios";
  let frase = "Mostrando " + nombreCantidad;

  if (estado.categoria !== "todas") {
    frase += " en " + NOMBRES_CATEGORIA[estado.categoria];
  }
  if (estado.busqueda.trim() !== "") {
    frase += " para «" + estado.busqueda.trim() + "»";
  }

  resumen.textContent = frase + ".";
}

function marcarFiltros() {
  const hayFiltro = estado.categoria !== "todas" || estado.busqueda.trim() !== "";
  const limpiar = document.querySelector("#btn-limpiar");
  if (!limpiar) {
    return;
  }
  limpiar.hidden = !hayFiltro;

  document.querySelectorAll(".chip").forEach((chip) => {
    const activo = chip.dataset.filtro === estado.categoria;
    chip.classList.toggle("activo", activo);
    if (activo) {
      chip.setAttribute("aria-current", "true");
    } else {
      chip.removeAttribute("aria-current");
    }
  });

  document.querySelectorAll(".categoria, .lista-filtros button").forEach((boton) => {
    boton.classList.toggle("activa", boton.classList.contains("categoria") && boton.dataset.filtro === estado.categoria);
    boton.classList.toggle("activo", boton.dataset.filtro === estado.categoria);
  });
}

function aplicarFiltro(categoria, desplazar) {
  if (!NOMBRES_CATEGORIA[categoria] && categoria !== "todas") {
    return;
  }
  if (!document.querySelector("#rejilla-productos")) {
    window.location.href = "index.html?categoria=" + encodeURIComponent(categoria) + "#productos";
    return;
  }
  estado.categoria = categoria;
  pintarCatalogo();
  cerrarMenu();
  if (desplazar) {
    document.querySelector("#productos").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function alEscribirBusqueda(evento) {
  estado.busqueda = evento.target.value;
  pintarCatalogo();
}

function alEnviarBusqueda(evento) {
  evento.preventDefault();
  const valor = document.querySelector("#campo-busqueda").value;
  if (!document.querySelector("#productos")) {
    window.location.href = "index.html?q=" + encodeURIComponent(valor) + "#productos";
    return;
  }
  estado.busqueda = valor;
  pintarCatalogo();
  document.querySelector("#productos").scrollIntoView({ behavior: "smooth", block: "start" });
}

function limpiarFiltros() {
  estado.categoria = "todas";
  estado.busqueda = "";
  document.querySelector("#campo-busqueda").value = "";
  pintarCatalogo();
}

function alPulsarCatalogo(evento, origen) {
  const boton = evento.target.closest("[data-accion]");
  if (!boton) {
    return;
  }
  const zona = origen || "catalogo";
  if (boton.dataset.accion === "favorito") {
    alternarFavorito(boton.dataset.id, zona);
  }
  if (boton.dataset.accion === "anadir") {
    anadirAlCarrito(boton.dataset.id);
  }
}

function alternarBuscador() {
  const formulario = document.querySelector("#buscador");
  const boton = document.querySelector("#btn-buscar");
  const abrir = formulario.hidden;
  formulario.hidden = !abrir;
  boton.setAttribute("aria-expanded", String(abrir));
  boton.querySelector(".sr-only").textContent = abrir ? "Cerrar el buscador" : "Abrir el buscador";
  if (abrir) {
    document.querySelector("#campo-busqueda").focus();
  }
}

/* =========================================================
   Favoritos
   ========================================================= */

function alternarFavorito(id, origen) {
  const producto = buscarProducto(id);
  if (!producto) {
    return;
  }

  const posicion = estado.favoritos.indexOf(id);
  if (posicion >= 0) {
    estado.favoritos.splice(posicion, 1);
    avisar("Quitado de favoritos: " + producto.nombre);
  } else {
    estado.favoritos.push(id);
    avisar("Guardado en favoritos: " + producto.nombre);
  }

  guardarJSON(CLAVE_FAVORITOS, estado.favoritos);
  pintarCatalogo();
  pintarDestacados();
  pintarFavoritos();
  actualizarContadores();
  if (origen === "ficha") {
    marcarFavoritoFicha();
  }

  /* Al volver a pintar las tarjetas, el botón pulsado desaparece.
     Devolvemos el foco al corazón nuevo para no perder el teclado. */
  if (origen === "catalogo" || origen === "destacados") {
    const seguro = window.CSS && CSS.escape ? CSS.escape(id) : id;
    const raiz = origen === "destacados" ? "#rejilla-destacados" : "#rejilla-productos";
    const corazon = document.querySelector(raiz + " [data-id='" + seguro + "'] [data-accion='favorito']");
    if (corazon) {
      corazon.focus();
    }
  } else if (origen !== "ficha") {
    const siguiente = document.querySelector("#lista-favoritos button, #panel-favoritos .panel-cerrar");
    if (siguiente) {
      siguiente.focus();
    }
  }
}

function pintarFavoritos() {
  const lista = document.querySelector("#lista-favoritos");
  const plantilla = document.querySelector("#plantilla-favorito");
  const vacio = document.querySelector("#favoritos-vacio");

  lista.replaceChildren();

  estado.favoritos.forEach((id) => {
    const producto = buscarProducto(id);
    const linea = plantilla.content.firstElementChild.cloneNode(true);
    linea.dataset.id = id;
    ponerFoto(linea.querySelector("img"), producto.foto, "");
    linea.querySelector("h3").textContent = producto.nombre;
    linea.querySelector(".linea-unitario").textContent = formatoPrecio(producto.precio);
    linea.querySelectorAll("button").forEach((boton) => {
      boton.dataset.id = id;
    });
    lista.append(linea);
  });

  vacio.hidden = estado.favoritos.length > 0;
  const titulo = document.querySelector("#titulo-favoritos");
  titulo.textContent = estado.favoritos.length ? "Favoritos (" + estado.favoritos.length + ")" : "Favoritos";
}

function alPulsarFavoritos(evento) {
  const boton = evento.target.closest("[data-accion]");
  if (!boton) {
    return;
  }
  if (boton.dataset.accion === "anadir") {
    anadirAlCarrito(boton.dataset.id);
  }
  if (boton.dataset.accion === "quitar-favorito") {
    alternarFavorito(boton.dataset.id, "panel");
  }
}

/* =========================================================
   Carrito
   ========================================================= */

/**
 * silencioso = true cuando lo llama el pack, para no enseñar
 * un aviso por cada producto y mostrar uno solo al final.
 * Devuelve false si no se pudo añadir (por ejemplo, al llegar al máximo).
 */
function claveDe(linea) {
  return [linea.id, linea.talla || "", linea.color || ""].join("|");
}

function nombreConVariante(producto, linea) {
  const extras = [linea.talla, linea.color].filter(Boolean);
  return extras.length ? producto.nombre + " (" + extras.join(", ") + ")" : producto.nombre;
}

function anadirAlCarrito(id, silencioso, opciones) {
  const producto = buscarProducto(id);
  if (!producto) {
    return false;
  }

  const extra = opciones || {};
  const talla = extra.talla || "";
  const color = extra.color || "";
  const cuanto = Math.max(1, Math.round(Number(extra.cantidad) || 1));
  const linea = estado.carrito.find((item) => item.id === id && (item.talla || "") === talla && (item.color || "") === color);
  const actual = linea ? linea.cantidad : 0;

  if (actual + cuanto > MAXIMO_UNIDADES) {
    avisar("Máximo " + MAXIMO_UNIDADES + " unidades de " + producto.nombre + ".");
    return false;
  }

  if (linea) {
    linea.cantidad += cuanto;
    if (!silencioso) {
      avisar("Cantidad actualizada: " + nombreConVariante(producto, linea));
    }
  } else {
    estado.carrito.push({ id: id, cantidad: cuanto, talla: talla, color: color });
    if (!silencioso) {
      avisar(nombreConVariante(producto, { talla: talla, color: color }) + " añadido al carrito");
    }
  }

  ocultarAvisoPedido();
  guardarJSON(CLAVE_CARRITO, estado.carrito);
  pintarCarrito();
  actualizarContadores(true);
  return true;
}

function cambiarCantidad(clave, delta) {
  const linea = estado.carrito.find((item) => claveDe(item) === clave);
  const producto = linea ? buscarProducto(linea.id) : null;
  if (!linea || !producto) {
    return;
  }

  const siguiente = linea.cantidad + delta;
  if (siguiente > MAXIMO_UNIDADES) {
    avisar("Máximo " + MAXIMO_UNIDADES + " unidades.");
    return;
  }
  if (siguiente < 1) {
    eliminarDelCarrito(clave);
    return;
  }

  linea.cantidad = siguiente;
  ocultarAvisoPedido();
  guardarJSON(CLAVE_CARRITO, estado.carrito);
  pintarCarrito();
  actualizarContadores();

  const seguro = window.CSS && CSS.escape ? CSS.escape(clave) : clave;
  const accion = delta > 0 ? "mas" : "menos";
  const boton = document.querySelector("#lista-carrito [data-clave='" + seguro + "'] [data-accion='" + accion + "']");
  if (boton) {
    boton.focus();
  }
}

function eliminarDelCarrito(clave) {
  const linea = estado.carrito.find((item) => claveDe(item) === clave);
  const producto = linea ? buscarProducto(linea.id) : null;
  estado.carrito = estado.carrito.filter((item) => claveDe(item) !== clave);
  ocultarAvisoPedido();
  guardarJSON(CLAVE_CARRITO, estado.carrito);
  pintarCarrito();
  actualizarContadores();
  if (producto && linea) {
    avisar("Quitado del carrito: " + nombreConVariante(producto, linea));
  }
}

function anadirPack() {
  const anadidos = PACK_DOMINGO.filter((id) => anadirAlCarrito(id, true)).length;
  if (anadidos === PACK_DOMINGO.length) {
    avisar("Pack del domingo añadido al carrito");
  }
  abrirPanel(document.querySelector("#panel-carrito"), document.querySelector("#btn-pack"));
}

function calcularTotal() {
  return estado.carrito.reduce((suma, linea) => {
    const producto = buscarProducto(linea.id);
    return suma + (producto ? producto.precio * linea.cantidad : 0);
  }, 0);
}

function contarArticulos() {
  return estado.carrito.reduce((suma, linea) => suma + linea.cantidad, 0);
}

function pintarCarrito() {
  const lista = document.querySelector("#lista-carrito");
  const plantilla = document.querySelector("#plantilla-linea");
  const vacio = document.querySelector("#carrito-vacio");
  const total = calcularTotal();
  const unidades = contarArticulos();

  lista.replaceChildren();

  estado.carrito.forEach((linea) => {
    const producto = buscarProducto(linea.id);
    const nodo = plantilla.content.firstElementChild.cloneNode(true);
    const clave = claveDe(linea);
    const visible = nombreConVariante(producto, linea);
    nodo.dataset.id = linea.id;
    nodo.dataset.clave = clave;
    ponerFoto(nodo.querySelector("img"), producto.foto, "");
    nodo.querySelector("h3").textContent = visible;
    nodo.querySelector(".linea-unitario").textContent = formatoPrecio(producto.precio) + " / ud.";
    nodo.querySelector(".cantidad-num").textContent = String(linea.cantidad);
    nodo.querySelector(".linea-total").textContent = formatoPrecio(producto.precio * linea.cantidad);
    nodo.querySelector("[data-accion='menos']").setAttribute("aria-label", "Reducir cantidad de " + visible);
    nodo.querySelector("[data-accion='mas']").setAttribute("aria-label", "Aumentar cantidad de " + visible);
    nodo.querySelector("[data-accion='eliminar']").setAttribute("aria-label", "Quitar " + visible + " del carrito");
    nodo.querySelectorAll("button").forEach((boton) => {
      boton.dataset.id = linea.id;
      boton.dataset.clave = clave;
    });
    lista.append(nodo);
  });

  const avisoVisible = !document.querySelector("#aviso-pedido").hidden;
  vacio.hidden = unidades > 0 || avisoVisible;
  document.querySelector("#total-carrito").textContent = formatoPrecio(total);
  document.querySelector("#btn-simular").disabled = unidades === 0;

  const titulo = document.querySelector("#titulo-carrito");
  titulo.textContent = unidades ? "Carrito (" + unidades + ")" : "Carrito";
}

function alPulsarCarrito(evento) {
  const boton = evento.target.closest("[data-accion]");
  if (!boton) {
    return;
  }
  const clave = boton.dataset.clave || boton.dataset.id;
  if (boton.dataset.accion === "mas") {
    cambiarCantidad(clave, 1);
  }
  if (boton.dataset.accion === "menos") {
    cambiarCantidad(clave, -1);
  }
  if (boton.dataset.accion === "eliminar") {
    eliminarDelCarrito(clave);
  }
}

/**
 * El pedido no sale de la página: anotamos un número inventado,
 * enseñamos el resumen y vaciamos el carrito.
 */
function simularPedido() {
  if (estado.carrito.length === 0) {
    return;
  }

  const lineas = estado.carrito.map((linea) => {
    const producto = buscarProducto(linea.id);
    return {
      nombre: nombreConVariante(producto, linea),
      cantidad: linea.cantidad,
      importe: producto.precio * linea.cantidad
    };
  });
  const total = calcularTotal();
  const numero = "HP-" + String(Date.now()).slice(-5);

  estado.carrito = [];
  guardarJSON(CLAVE_CARRITO, estado.carrito);
  pintarCarrito();
  actualizarContadores();
  mostrarAvisoPedido(numero, lineas, total);
}

function mostrarAvisoPedido(numero, lineas, total) {
  const aviso = document.querySelector("#aviso-pedido");
  aviso.replaceChildren();

  const titulo = document.createElement("h3");
  titulo.textContent = "Pedido " + numero;

  const detalle = document.createElement("ul");
  lineas.forEach((linea) => {
    const item = document.createElement("li");
    item.textContent = linea.cantidad + " × " + linea.nombre + " — " + formatoPrecio(linea.importe);
    detalle.append(item);
  });

  const cierre = document.createElement("p");
  cierre.textContent = "Total: " + formatoPrecio(total) + ". El carrito vuelve a estar vacío.";

  aviso.append(titulo, detalle, cierre);
  aviso.hidden = false;
  document.querySelector("#carrito-vacio").hidden = true;
  document.querySelector("#btn-simular").disabled = true;
}

function ocultarAvisoPedido() {
  const aviso = document.querySelector("#aviso-pedido");
  if (!aviso) {
    return;
  }
  aviso.hidden = true;
  aviso.replaceChildren();
}

function pintarPrecioPack() {
  const nodo = document.querySelector("#precio-pack");
  if (!nodo) {
    return;
  }
  const total = PACK_DOMINGO.reduce((suma, id) => suma + buscarProducto(id).precio, 0);
  nodo.textContent = formatoPrecio(total);
}

/* =========================================================
   Contadores, paneles y menú
   ========================================================= */

function actualizarContadores(animarCarrito) {
  const favoritos = estado.favoritos.length;
  const articulos = contarArticulos();

  ponerCuenta(document.querySelector("#cuenta-favoritos"), favoritos);
  ponerCuenta(document.querySelector("#cuenta-carrito"), articulos, animarCarrito);

  document.querySelector("#btn-favoritos").setAttribute(
    "aria-label",
    "Abrir favoritos, " + favoritos + (favoritos === 1 ? " producto" : " productos")
  );
  document.querySelector("#btn-carrito").setAttribute(
    "aria-label",
    "Abrir carrito, " + articulos + (articulos === 1 ? " artículo" : " artículos")
  );
}

function ponerCuenta(badge, numero, animar) {
  badge.textContent = String(numero);
  badge.dataset.vacio = numero === 0 ? "true" : "false";
  if (animar) {
    badge.classList.remove("pulso");
    /* Forzamos el reinicio de la animación si se añade otro producto seguido. */
    void badge.offsetWidth;
    badge.classList.add("pulso");
  }
}

function abrirPanel(panel, disparador) {
  document.querySelectorAll(".panel").forEach((otro) => {
    otro.classList.remove("abierto");
    otro.hidden = true;
  });

  estado.retornoFoco = disparador || document.activeElement;
  panel.hidden = false;
  document.body.classList.add("sin-scroll");
  /* inert aparta del tabulador el resto de la página mientras el panel está abierto. */
  ponerInerte(true);

  /* Dos frames: el primero pinta el panel fuera de la pantalla
     y el segundo lo deja entrar con la transición. */
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => panel.classList.add("abierto"));
  });

  const cerrar = panel.querySelector(".panel-cerrar");
  if (cerrar) {
    cerrar.focus();
  }
}

function cerrarPaneles(devolverFoco) {
  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.remove("abierto");
    panel.hidden = true;
  });
  document.body.classList.remove("sin-scroll");
  ponerInerte(false);

  if (devolverFoco && estado.retornoFoco) {
    estado.retornoFoco.focus();
    estado.retornoFoco = null;
  }
}

/** Evita que el tabulador se escape del panel mientras está abierto. */
function atraparTabulador(evento) {
  const panel = document.querySelector(".panel.abierto");
  if (!panel) {
    return;
  }

  const focos = Array.from(panel.querySelectorAll("button, a, input, select, textarea"))
    .filter((elemento) => !elemento.disabled && elemento.offsetParent !== null);

  if (focos.length === 0) {
    return;
  }

  const primero = focos[0];
  const ultimo = focos[focos.length - 1];

  if (evento.shiftKey && document.activeElement === primero) {
    evento.preventDefault();
    ultimo.focus();
  } else if (!evento.shiftKey && document.activeElement === ultimo) {
    evento.preventDefault();
    primero.focus();
  }
}

function ponerInerte(valor) {
  document.querySelector(".cabecera").inert = valor;
  document.querySelector("main").inert = valor;
  document.querySelector(".pie").inert = valor;
}

function alternarMenu() {
  const nav = document.querySelector("#nav-principal");
  const boton = document.querySelector("#btn-menu");
  const abierto = nav.classList.toggle("abierto");
  boton.setAttribute("aria-expanded", String(abierto));
  boton.querySelector(".sr-only").textContent = abierto ? "Cerrar menú" : "Abrir menú";
}

function cerrarMenu() {
  const nav = document.querySelector("#nav-principal");
  const boton = document.querySelector("#btn-menu");
  nav.classList.remove("abierto");
  boton.setAttribute("aria-expanded", "false");
  boton.querySelector(".sr-only").textContent = "Abrir menú";
}

/* =========================================================
   Formulario simulado y reinicio
   ========================================================= */

function enviarFormulario(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  const error = document.querySelector("#error-form");
  const exito = document.querySelector("#exito-form");

  exito.hidden = true;
  error.hidden = true;
  formulario.classList.add("mostrar-errores");

  if (formulario.nombre.value.trim().length < 2) {
    formulario.nombre.value = formulario.nombre.value.trim();
  }

  if (!formulario.checkValidity()) {
    const campoInvalido = formulario.querySelector(":invalid");
    error.hidden = false;
    error.textContent = mensajeDeCampo(campoInvalido);
    if (campoInvalido) {
      campoInvalido.focus();
    }
    return;
  }

  const nombre = formulario.nombre.value.trim();
  formulario.reset();
  formulario.classList.remove("mostrar-errores");
  exito.hidden = false;
  exito.textContent = "Gracias, " + nombre + ". Hemos recibido tu opinión.";
}

/** Textos propios, en español, cuando falta algún dato del formulario. */
function mensajeDeCampo(campo) {
  if (!campo) {
    return "Revisa los campos marcados.";
  }
  if (campo.name === "nombre") {
    return "Escribe un nombre de al menos 2 letras.";
  }
  if (campo.name === "correo") {
    return "Escribe un correo con forma válida, por ejemplo tu@correo.com.";
  }
  if (campo.name === "motivo") {
    return "Elige un motivo de la lista.";
  }
  if (campo.name === "mensaje") {
    return "La opinión necesita al menos 10 caracteres.";
  }
  if (campo.name === "aviso") {
    return "Marca la casilla para continuar.";
  }
  return "Revisa el formulario antes de continuar.";
}

/**
 * El borrado pide una segunda pulsación.
 * Así es más difícil vaciar favoritos y carrito sin querer.
 */
function pedirReinicio() {
  const aviso = document.querySelector("#confirmar-borrado");
  if (aviso.hidden) {
    aviso.hidden = false;
    window.clearTimeout(temporizadorBorrado);
    temporizadorBorrado = window.setTimeout(() => {
      aviso.hidden = true;
    }, 4000);
    return;
  }

  window.clearTimeout(temporizadorBorrado);
  aviso.hidden = true;
  estado.favoritos = [];
  estado.carrito = [];
  guardarJSON(CLAVE_FAVORITOS, []);
  guardarJSON(CLAVE_CARRITO, []);
  ocultarAvisoPedido();
  pintarCatalogo();
  pintarFavoritos();
  pintarCarrito();
  actualizarContadores();
  avisar("Carrito y favoritos borrados de este navegador.");
}

/* =========================================================
   Utilidades: precios, avisos y localStorage
   ========================================================= */

/**
 * Prueba la foto en jpg, jpeg, png y webp.
 * La caja empieza con la clase sin-foto: así se lee «Imagen pendiente»
 * y no aparece el icono de imagen rota. Si un archivo carga, se quita esa clase.
 */
function ponerFoto(img, rutaBase, alt) {
  const caja = img.closest(".tarjeta-visual, .miniatura, .destacado-visual, .ficha-marco");
  let indice = 0;

  img.alt = alt || "";
  if (caja) {
    caja.classList.add("sin-foto");
    const lupa = caja.querySelector(".btn-lupa");
    if (lupa) {
      lupa.hidden = true;
    }
  }

  function fallo() {
    indice += 1;
    if (indice < EXTENSIONES_FOTO.length) {
      img.src = rutaBase + "." + EXTENSIONES_FOTO[indice];
      return;
    }
    img.removeEventListener("error", fallo);
    img.removeAttribute("src");
  }

  img.addEventListener("error", fallo);
  img.addEventListener("load", () => {
    if (img.naturalWidth > 0) {
      img.removeEventListener("error", fallo);
      if (caja) {
        caja.classList.remove("sin-foto");
        const lupa = caja.querySelector(".btn-lupa");
        if (lupa) {
          lupa.hidden = false;
        }
      }
    }
  });

  img.src = rutaBase + "." + EXTENSIONES_FOTO[0];
}

/**
 * Los banners son opcionales. Si existe la foto, sustituye al dibujo decorativo.
 * Rutas: assets/images/banners/principal y assets/images/banners/promo.
 */
function prepararBanners() {
  document.querySelectorAll(".foto-banner").forEach((img) => {
    let indice = 0;

    function fallo() {
      indice += 1;
      if (indice < EXTENSIONES_FOTO.length) {
        img.src = img.dataset.base + "." + EXTENSIONES_FOTO[indice];
        return;
      }
      img.removeEventListener("error", fallo);
      img.removeAttribute("src");
    }

    img.addEventListener("error", fallo);
    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        img.removeEventListener("error", fallo);
        img.hidden = false;
        const figura = img.closest(".hero-figura, .promo-figura");
        if (figura) {
          figura.classList.add("con-foto");
        }
      }
    });

    img.src = img.dataset.base + "." + EXTENSIONES_FOTO[0];
  });
}

/** 2490 céntimos se muestran como 24,90 €. */
function formatoPrecio(centimos) {
  return (centimos / 100).toLocaleString("es-ES", {
    style: "currency",
    currency: "EUR"
  });
}

function avisar(mensaje) {
  const toast = document.querySelector("#toast");
  toast.textContent = mensaje;
  toast.classList.add("visible");
  window.clearTimeout(temporizadorAviso);
  temporizadorAviso = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2400);
}

function cargarJSON(clave, respaldo) {
  try {
    const texto = localStorage.getItem(clave);
    if (!texto) {
      return respaldo;
    }
    return JSON.parse(texto);
  } catch (error) {
    /* Si el navegador bloquea el almacenamiento, seguimos en memoria. */
    return respaldo;
  }
}

function guardarJSON(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    avisar("Este navegador no deja guardar los datos.");
  }
}

function normalizarFavoritos(lista) {
  if (!Array.isArray(lista)) {
    return [];
  }
  return lista.filter((id, indice) => {
    return typeof id === "string" && buscarProducto(id) && lista.indexOf(id) === indice;
  });
}

function normalizarCarrito(lista) {
  if (!Array.isArray(lista)) {
    return [];
  }
  return lista
    .filter((linea) => linea && buscarProducto(linea.id))
    .map((linea) => ({
      id: linea.id,
      cantidad: Math.min(MAXIMO_UNIDADES, Math.max(1, Math.round(Number(linea.cantidad)) || 1)),
      talla: typeof linea.talla === "string" ? linea.talla : "",
      color: typeof linea.color === "string" ? linea.color : ""
    }));
}

/* =========================================================
   Ficha, zoom y pantalla de carga
   ========================================================= */

let focoLuz = null;
let cantidadFicha = 1;

function retirarCarga() {
  const capa = document.querySelector("#carga");
  if (!capa) {
    return;
  }
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducir) {
    capa.remove();
    return;
  }
  capa.classList.add("carga-salida");
  capa.addEventListener("transitionend", () => capa.remove(), { once: true });
  window.setTimeout(() => {
    if (capa.isConnected) {
      capa.remove();
    }
  }, 500);
}

function prepararZoomYLuz() {
  document.addEventListener("pointermove", alMoverZoom);
  document.addEventListener("pointerout", (evento) => {
    const caja = evento.target.closest(".tarjeta-visual, .destacado-visual, .ficha-marco");
    if (!caja || caja.contains(evento.relatedTarget)) {
      return;
    }
    soltarZoom(caja);
  });
  document.addEventListener("click", (evento) => {
    const lupa = evento.target.closest("[data-accion='ampliar']");
    if (lupa) {
      evento.preventDefault();
      evento.stopPropagation();
      const caja = lupa.closest(".tarjeta-visual, .destacado-visual, .ficha-marco");
      const img = caja ? caja.querySelector("img") : null;
      if (!caja || caja.classList.contains("sin-foto") || !img || !img.getAttribute("src")) {
        return;
      }
      abrirLuz(img.currentSrc || img.src, img.alt, lupa);
      return;
    }
    if (evento.target.closest("[data-cerrar-luz]")) {
      cerrarLuz(true);
    }
  });
}

function zoomConRaton() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function alMoverZoom(evento) {
  const caja = evento.target.closest(".tarjeta-visual, .destacado-visual, .ficha-marco");
  document.querySelectorAll(".zoom-activo").forEach((otra) => {
    if (otra !== caja) {
      soltarZoom(otra);
    }
  });
  if (!caja || !zoomConRaton() || caja.classList.contains("sin-foto")) {
    return;
  }
  if (evento.target.closest("button")) {
    soltarZoom(caja);
    return;
  }
  const img = caja.querySelector("img");
  if (!img || !img.getAttribute("src")) {
    return;
  }
  const rect = caja.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) {
    return;
  }
  const x = Math.min(100, Math.max(0, ((evento.clientX - rect.left) / rect.width) * 100));
  const y = Math.min(100, Math.max(0, ((evento.clientY - rect.top) / rect.height) * 100));
  img.style.transformOrigin = x + "% " + y + "%";
  if (!caja.classList.contains("zoom-activo")) {
    img.style.transform = "scale(1.4)";
    caja.classList.add("zoom-activo");
  }
}

function soltarZoom(caja) {
  const img = caja.querySelector("img");
  if (img) {
    img.style.transform = "";
  }
  caja.classList.remove("zoom-activo");
}

function abrirLuz(src, alt, disparador) {
  const luz = document.querySelector("#luz");
  const img = document.querySelector("#luz-img");
  if (!luz || !img || !src) {
    return;
  }
  focoLuz = disparador || document.activeElement;
  img.src = src;
  img.alt = alt || "Fotografía ampliada";
  luz.hidden = false;
  document.body.classList.add("sin-scroll");
  const cerrar = luz.querySelector(".luz-cerrar");
  if (cerrar) {
    cerrar.focus();
  }
}

function cerrarLuz(devolverFoco) {
  const luz = document.querySelector("#luz");
  if (!luz || luz.hidden) {
    return false;
  }
  luz.hidden = true;
  if (!document.querySelector(".panel.abierto")) {
    document.body.classList.remove("sin-scroll");
  }
  if (devolverFoco && focoLuz && focoLuz.focus) {
    focoLuz.focus();
  }
  focoLuz = null;
  return true;
}

function resolverRuta(rutaBase) {
  return new Promise((resolve) => {
    let indice = 0;
    const prueba = new Image();

    function intentar() {
      if (!rutaBase || indice >= EXTENSIONES_FOTO.length) {
        resolve(null);
        return;
      }
      prueba.src = rutaBase + "." + EXTENSIONES_FOTO[indice];
    }

    prueba.addEventListener("load", () => {
      resolve(prueba.naturalWidth > 0 ? prueba.src : null);
    });
    prueba.addEventListener("error", () => {
      indice += 1;
      intentar();
    });
    intentar();
  });
}

function iniciarFicha() {
  pintarFavoritos();
  pintarCarrito();
  actualizarContadores();
  prepararEventos();
  pintarFicha();
}

function idDeLaFicha() {
  return new URLSearchParams(window.location.search).get("id") || "";
}

function marcarFavoritoFicha() {
  const producto = buscarProducto(idDeLaFicha());
  const boton = document.querySelector("#btn-favorito-ficha");
  if (!producto || !boton) {
    return;
  }
  const activo = estado.favoritos.includes(producto.id);
  boton.setAttribute("aria-pressed", String(activo));
  boton.textContent = activo ? "En favoritos" : "Añadir a favoritos";
}

function pintarFicha() {
  const raiz = document.querySelector("#ficha");
  if (!raiz) {
    return;
  }
  const producto = buscarProducto(idDeLaFicha());
  if (!producto) {
    raiz.innerHTML = "<p class=\"medida\">Este accesorio no está en el catálogo.</p><p><a class=\"btn btn-principal\" href=\"index.html#productos\">Volver al catálogo</a></p>";
    document.title = "Producto no encontrado · Happy Paws";
    return;
  }

  document.title = producto.nombre + " · Happy Paws";
  document.querySelector("#miga-categoria").textContent = NOMBRES_CATEGORIA[producto.categoria];
  document.querySelector("#miga-categoria").href = "index.html?categoria=" + encodeURIComponent(producto.categoria) + "#productos";
  document.querySelector("#miga-producto").textContent = producto.nombre;
  document.querySelector("#ficha-categoria").textContent = NOMBRES_CATEGORIA[producto.categoria];
  document.querySelector("#ficha-nombre").textContent = producto.nombre;
  document.querySelector("#ficha-precio").textContent = formatoPrecio(producto.precio);
  document.querySelector("#ficha-descripcion").textContent = producto.descripcionLarga || producto.descripcion;
  document.querySelector("#ficha-materiales").textContent = producto.materiales || "";
  document.querySelector("#ficha-cuidado").textContent = producto.cuidado || "";

  const lista = document.querySelector("#ficha-caracteristicas");
  lista.replaceChildren();
  (producto.caracteristicas || []).forEach((texto) => {
    const item = document.createElement("li");
    item.textContent = texto;
    lista.append(item);
  });
  document.querySelector("#bloque-caracteristicas").hidden = lista.children.length === 0;

  pintarOpciones("#ficha-tallas", "#bloque-tallas", producto.tallas, "talla");
  pintarOpciones("#ficha-colores", "#bloque-colores", (producto.colores || []).map((color) => color.nombre), "color");
  if (producto.tallas && producto.tallas.indexOf("M") >= 0) {
    const media = document.querySelector("#ficha-tallas button[data-valor='M']");
    if (media) {
      elegirOpcion(media);
    }
  } else {
    const primera = document.querySelector("#ficha-tallas button");
    if (primera) {
      elegirOpcion(primera);
    }
  }
  const primerColor = document.querySelector("#ficha-colores button");
  if (primerColor) {
    elegirOpcion(primerColor);
  }

  cantidadFicha = 1;
  document.querySelector("#cantidad-ficha").textContent = "1";
  marcarFavoritoFicha();
  document.querySelector("#btn-favorito-ficha").dataset.id = producto.id;
  prepararControlesFicha(producto);
  pintarRelacionados(producto);
  cargarGaleria(producto);
}

function pintarOpciones(selector, bloque, valores, tipo) {
  const caja = document.querySelector(selector);
  const grupo = document.querySelector(bloque);
  caja.replaceChildren();
  if (!valores || valores.length < (tipo === "color" ? 2 : 1)) {
    grupo.hidden = true;
    return;
  }
  grupo.hidden = false;
  valores.forEach((valor) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "opcion";
    boton.dataset.valor = valor;
    boton.dataset.tipo = tipo;
    boton.textContent = valor;
    if (tipo === "color") {
      const producto = buscarProducto(idDeLaFicha());
      const color = (producto.colores || []).find((item) => item.nombre === valor);
      if (color) {
        boton.style.setProperty("--muestra", color.hex);
        boton.classList.add("opcion-color");
      }
    }
    caja.append(boton);
  });
}

function elegirOpcion(boton) {
  boton.parentElement.querySelectorAll(".opcion").forEach((otro) => {
    const activo = otro === boton;
    otro.classList.toggle("activa", activo);
    otro.setAttribute("aria-pressed", String(activo));
  });
}

function valorElegido(selector) {
  const activo = document.querySelector(selector + " .opcion.activa");
  return activo ? activo.dataset.valor : "";
}

function prepararControlesFicha(producto) {
  al("#menos-ficha", "click", () => {
    cantidadFicha = Math.max(1, cantidadFicha - 1);
    document.querySelector("#cantidad-ficha").textContent = String(cantidadFicha);
  });
  al("#mas-ficha", "click", () => {
    cantidadFicha = Math.min(MAXIMO_UNIDADES, cantidadFicha + 1);
    document.querySelector("#cantidad-ficha").textContent = String(cantidadFicha);
  });
  al("#btn-favorito-ficha", "click", () => {
    alternarFavorito(producto.id, "ficha");
  });
  al("#btn-anadir-ficha", "click", () => {
    const grupoTallas = document.querySelector("#bloque-tallas");
    const grupoColores = document.querySelector("#bloque-colores");
    anadirAlCarrito(producto.id, false, {
      cantidad: cantidadFicha,
      talla: grupoTallas && !grupoTallas.hidden ? valorElegido("#ficha-tallas") : "",
      color: grupoColores && !grupoColores.hidden ? valorElegido("#ficha-colores") : ""
    });
  });
  const elegir = (evento) => {
    const boton = evento.target.closest(".opcion");
    if (boton) {
      elegirOpcion(boton);
    }
  };
  al("#bloque-tallas", "click", elegir);
  al("#bloque-colores", "click", elegir);
  al("#ficha-miniaturas", "click", (evento) => {
    const mini = evento.target.closest("[data-src]");
    if (!mini) {
      return;
    }
    const principal = document.querySelector("#ficha-foto");
    principal.src = mini.dataset.src;
    document.querySelectorAll("#ficha-miniaturas button").forEach((boton) => {
      boton.classList.toggle("activa", boton === mini);
      boton.setAttribute("aria-current", boton === mini ? "true" : "false");
    });
  });
}

function pintarRelacionados(producto) {
  const caja = document.querySelector("#ficha-relacionados");
  const seccion = document.querySelector("#bloque-relacionados");
  const otros = PRODUCTOS.filter((item) => item.categoria === producto.categoria && item.id !== producto.id).slice(0, 3);
  caja.replaceChildren();
  seccion.hidden = otros.length === 0;
  otros.forEach((item) => {
    const articulo = document.createElement("article");
    articulo.className = "relacionado";
    articulo.innerHTML =
      "<div class=\"tarjeta-visual sin-foto\">" +
        "<a class=\"enlace-ficha\" href=\"" + rutaFicha(item.id) + "\"></a>" +
        "<button class=\"btn-lupa\" type=\"button\" data-accion=\"ampliar\" hidden><span class=\"sr-only\">Ampliar fotografía</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" width=\"16\" height=\"16\"><circle cx=\"10.5\" cy=\"10.5\" r=\"5.5\" fill=\"none\" stroke=\"#333\" stroke-width=\"1.6\"/><path d=\"M14.6 14.6L19 19\" stroke=\"#333\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg></button>" +
        "<p class=\"pendiente\">Imagen pendiente</p>" +
      "</div>" +
      "<h3><a class=\"enlace-nombre\" href=\"" + rutaFicha(item.id) + "\"></a></h3>" +
      "<p class=\"precio\"></p>";
    const img = document.createElement("img");
    img.alt = item.alt;
    articulo.querySelector(".enlace-ficha").append(img);
    articulo.querySelector(".precio").textContent = formatoPrecio(item.precio);
    enlazarFicha(articulo, item);
    ponerFoto(img, item.foto, item.alt);
    caja.append(articulo);
  });
}

function cargarGaleria(producto) {
  const rutas = producto.fotos && producto.fotos.length ? producto.fotos : [producto.foto];
  const marco = document.querySelector(".ficha-marco");
  const img = document.querySelector("#ficha-foto");
  const tira = document.querySelector("#ficha-miniaturas");
  img.alt = producto.alt || producto.nombre;

  Promise.all(rutas.map((ruta) => resolverRuta(ruta))).then((urls) => {
    const validas = urls.filter(Boolean);
    tira.replaceChildren();
    if (validas.length === 0) {
      marco.classList.add("sin-foto");
      img.removeAttribute("src");
      marco.querySelector(".btn-lupa").hidden = true;
      marco.querySelector(".pendiente").hidden = false;
      tira.hidden = true;
      return;
    }
    marco.classList.remove("sin-foto");
    marco.querySelector(".pendiente").hidden = true;
    marco.querySelector(".btn-lupa").hidden = false;
    img.src = validas[0];
    tira.hidden = validas.length < 2;
    validas.forEach((url, indice) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = indice === 0 ? "mini activa" : "mini";
      boton.dataset.src = url;
      boton.setAttribute("aria-label", "Fotografía " + (indice + 1) + " de " + producto.nombre);
      boton.setAttribute("aria-current", indice === 0 ? "true" : "false");
      const mini = document.createElement("img");
      mini.src = url;
      mini.alt = "";
      boton.append(mini);
      tira.append(boton);
    });
  });
}
