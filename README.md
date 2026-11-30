# Happy Paws

Tienda de accesorios para mascotas.

El eslogan es *Pequeñas huellas, grandes alegrías*. El catálogo, las opiniones, el formulario y el carrito funcionan en el navegador.

## Cómo abrir la página

No hace falta instalar nada ni usar la terminal.

1. Entra en la carpeta del proyecto.
2. Haz doble clic en `index.html`.
3. Si el sistema pregunta con qué abrirlo, elige Chrome, Edge o Firefox.

También puedes arrastrar `index.html` a una ventana del navegador.

La primera vez, con internet, se descarga la tipografía Poppins desde Google Fonts. Si no hay conexión, la página sigue funcionando con Segoe UI.

## Qué se puede probar

- **Buscador.** Escribe en la cabecera, por ejemplo `cama`, `luna` o `arnes` (sin tilde también vale). Pulsa Enter o el icono de la lupa para bajar al catálogo.
- **Categorías.** Las seis tarjetas grandes, las pastillas del catálogo y la lista del pie filtran los productos. Combinan con la búsqueda. *Limpiar* o *Ver todo el catálogo* lo dejan como al principio.
- **Favoritos.** El corazón de cada tarjeta guarda o quita el producto. El botón de la cabecera abre la lista. Desde ahí también se puede pasar un favorito al carrito.
- **Carrito.** *Añadir* suma unidades (máximo 8 de cada producto). En el panel se puede restar, sumar, quitar y ver el total en euros. *Hacer pedido* muestra el resguardo y vacía el carrito.
- **Pack del domingo.** El bloque compacto mete a la vez la correa Picnic y el collar Confetti.
- **Redactar opinión.** El formulario es la sección para escribir una opinión. Comprueba los campos y enseña un aviso.
- **Móvil.** Por debajo de unos 1080 px de ancho, el menú se esconde detrás del botón de tres rayas. El buscador, los favoritos y el carrito siguen a la vista.
- **Memoria.** Al recargar la página, carrito y favoritos siguen ahí. Se guardan en `localStorage` con las claves `happyPawsCarrito` y `happyPawsFavoritos`.
- **Borrar los datos.** En el pie, *Borrar datos guardados* pide una segunda pulsación y los deja a cero.

Mientras una fotografía no esté en su carpeta, la tarjeta muestra el texto **Imagen pendiente**.

## Dónde está cada cosa

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Estructura de la página, textos y plantillas de las tarjetas |
| `styles.css` | Colores, composición, responsive y animaciones |
| `script.js` | Lista de productos, filtros, favoritos, carrito y formulario |
| `assets/images/logo.svg` | Logotipo: huella con corazón |
| `assets/images/hero-mascotas.svg` | Dibujo decorativo del banner, no es un producto |
| `assets/images/sobre-mascotas.svg` | Dibujo decorativo de la sección «La tienda» |
| `assets/images/huella.svg` | Huella decorativa |
| `assets/images/arneses/` y el resto de carpetas | Aquí van tus fotografías reales |

El catálogo no está escrito doce veces en el HTML. La lista `PRODUCTOS`, al principio de `script.js`, es la única configuración. Al cargar la página, el script clona la plantilla `#plantilla-producto` y rellena nombre, precio, texto y foto.

Los precios están en **céntimos**: `2490` se ve como `24,90 €`. Así la suma del carrito no se estropea con decimales.

## Cómo poner tus fotografías

Las fotos de producto no se descargan solas. Tú las eliges y las guardas en la carpeta de su categoría.

Formatos admitidos, en este orden de preferencia: **`.jpg`**, **`.jpeg`**, **`.png`**, **`.webp`**. Si dejas el mismo nombre con dos formatos, se usa el primero de esa lista.

El nombre del archivo va **sin espacios y sin tildes**, y sin escribir la extensión dentro de `script.js`. La página prueba las cuatro extensiones ella sola.

| Producto | Carpeta | Nombre del archivo |
| --- | --- | --- |
| Arnés Flores | `assets/images/arneses/` | `arnes-arcoiris.jpg` |
| Arnés Jardín de Rosas | `assets/images/arneses/` | `arnes-nube.jpg` |
| Collar Confetti | `assets/images/collares/` | `collar-campanita.jpg` |
| Collar Primavera | `assets/images/collares/` | `collar-estrella.jpg` |
| Correa Picnic | `assets/images/correas/` | `correa-paseo.jpg` |
| Correa Rosas Azules | `assets/images/correas/` | `correa-luna.jpg` |
| Cama Donut Rosa | `assets/images/camas/` | `cama-donut.jpg` |
| Cama Nube Lila | `assets/images/camas/` | `cama-nube.jpg` |
| Peluche Pulpo Rosa | `assets/images/juguetes/` | `pelota-sol.jpg` |
| Juguete Lata de Soda | `assets/images/juguetes/` | `raton-mimi.jpg` |
| Comedero Flores | `assets/images/comederos/` | `comedero-doble.jpg` |
| Comedero Doble Helado | `assets/images/comederos/` | `bebedero-mini.jpg` |

Puedes cambiar `.jpg` por `.jpeg`, `.png` o `.webp`. Ejemplo válido: `assets/images/camas/cama-nube.png`.

La foto se muestra entera, sin estirarla. Conviene una imagen cuadrada o casi cuadrada, con el producto sobre fondo claro.

### Más fotos en la ficha

Cada producto puede tener varias fotografías. La ficha (`producto.html?id=...`) las enseña como miniaturas. Si solo hay una, no aparecen huecos vacíos.

Por defecto la página busca, además de la foto principal, dos archivos más con el mismo nombre y un sufijo:

| Foto principal | Fotos extra, si las guardas |
| --- | --- |
| `arnes-arcoiris.jpg` | `arnes-arcoiris-2.jpg` y `arnes-arcoiris-3.jpg` |
| `cama-nube.jpg` | `cama-nube-2.jpg` y `cama-nube-3.jpg` |

El mismo criterio vale para el resto de productos, siempre en su carpeta. También valen `.jpeg`, `.png` y `.webp`.

Si quieres otro nombre, abre el producto en `script.js` y escribe la lista `fotos` con las rutas **sin extensión**:

```js
fotos: [
  "assets/images/arneses/arnes-arcoiris",
  "assets/images/arneses/detalle-cierre"
]
```

La primera ruta es la que se ve en el catálogo y al abrir la ficha.

### Banners opcionales

| Uso | Carpeta | Nombre |
| --- | --- | --- |
| Banner principal | `assets/images/banners/` | `principal.jpg` |

También valen `.jpeg`, `.png` y `.webp`. Si no hay archivo, el recuadro blanco de la derecha mantiene su tamaño y muestra «Imagen pendiente». Esa fotografía es la del perro y el gato del banner rosa.

## Cómo cambiar un producto

Abre `script.js` y busca la lista `PRODUCTOS`. Cada objeto tiene:

- `nombre`: lo que se lee en la tarjeta y en la ficha.
- `descripcion`: el texto corto del catálogo.
- `descripcionLarga`: el texto de la ficha.
- `caracteristicas`: lista de frases.
- `materiales` y `cuidado`: dos párrafos de la ficha.
- `precio`: céntimos. `1890` es 18,90 €.
- `categoria`: `arneses`, `collares`, `correas`, `camas`, `juguetes` o `comederos`.
- `foto`: ruta sin extensión, por ejemplo `assets/images/arneses/arnes-arcoiris`.
- `fotos`: galería opcional. Si no está, se usan `foto`, `foto-2` y `foto-3`.
- `alt`: texto alternativo de la fotografía.
- `tallas`: por ejemplo `["XS", "S", "M", "L"]`. Con la lista vacía no sale el selector.
- `colores`: por ejemplo `[{ nombre: "Rosa pastel", hex: "#FAC9D9" }]`. Hacen falta al menos dos para que salga el selector.

La ficha de cada accesorio es la misma página, `producto.html`. Se abre al pulsar la foto o el nombre, con la dirección `producto.html?id=arnes-arcoiris`. El `id` tiene que coincidir con el de la lista.

Para añadir uno nuevo, copia un objeto, cambia esos datos, guarda la foto en la carpeta de su categoría y recarga la página.

## Identidad visual

Los colores están en `:root`, al principio de `styles.css`:

- Blushing Pink `#FAC9D9` — arneses
- Lavender `#B4B5DF` — collares
- Arctic Paradise `#9DCCE4` — correas
- Pastel Yellow `#FFF38A` — camas
- Apricot Wash `#F2AC86` — juguetes
- Beach Glass `#96DCCD` — comederos
- Salmon Rose `#FF8F94`, Pastel Green `#AED0AE` y Quiet Tide `#B9DFEB` — botones, promoción y detalles
- Texto `#333333` y fondo `#FFFFFF`

Títulos y textos en Poppins.

## Aviso

El correo de la tienda es `hola@happypaws.ejemplo`.
