# Flora Botánica · Demo web — Guía de entrega

Demo multipágina para **Flora Botánica**, espacio floral en Elda (Alicante).
Todo el código es HTML, CSS y JavaScript plano, sin dependencias ni compilación.

---

## 1. Cómo abrir la demo

Abre `index.html` con doble clic, o sírvela en local para que todo funcione igual que en producción:

```bash
python -m http.server 5599
```

Después visita `http://localhost:5599`.

---

## 2. Archivos creados

```
index.html            Portada
servicios.html        Catálogo de servicios
bodas-eventos.html    Bodas y eventos
galeria.html          Galería con filtros y lightbox
sobre-nosotros.html   Marca, filosofía y estilo floral
contacto.html         Datos, formulario, mapa y FAQ
css/styles.css        Estilos (paleta, tipografía, responsive)
js/main.js            Menú móvil, animaciones, galería, formulario
assets/images/        Logotipo oficial
assets/icons/         Favicon y ornamentos botánicos en SVG
LEEME-DEMO.md         Este documento
```

### Intro de bienvenida

La portada abre con una cortina a pantalla completa: el logotipo aparece con un fundido, se despliega un filete verde salvia y entra la frase **«Lo natural no necesita adornos»**, en cursiva serif. Recoge lo que la propia clienta dice de su estilo: *natural, orgánico y nada recargado*.

Está pensada para no molestar:

- Dura **3,2 segundos** y se cierra sola con un fundido suave.
- Se salta con un clic, una tecla, la rueda del ratón o el primer deslizamiento en móvil.
- **Solo aparece una vez por visita.** Si el visitante vuelve al inicio desde otra página, no la vuelve a ver (se recuerda con `sessionStorage`).
- Está solo en `index.html`, no en el resto de páginas.
- No la ven quienes tienen activado el ajuste del sistema de «reducir movimiento», ni quien navegue sin JavaScript.
- Es decorativa: lleva `aria-hidden`, así que los lectores de pantalla la ignoran y no afecta al SEO.

Para cambiar la frase, se edita `.intro__frase` en `index.html`. Para quitar la intro por completo, basta con borrar el bloque `<div class="intro">` de `index.html`.

### Detalles botánicos

La web lleva dos ornamentos propios, dibujados en SVG de línea fina y en verde salvia:

- `assets/icons/rama-botanica.svg` — rama de hojas que aparece como marca de agua al margen de algunas secciones, al 5–8 % de opacidad. Se activa añadiendo la clase `section--botanic` a una `<section>`, y `section--botanic-left` para que salga por el lado contrario.
- `assets/icons/ramita-separador.svg` — motivo simétrico que separa bloques importantes, con `<div class="leaf-divider"><span></span></div>`.

Ambos son decorativos (`aria-hidden`, `pointer-events: none`), se reducen en móvil y nunca pasan por delante del texto. Para quitarlos basta con borrar esas clases; para cambiar su color, editar el atributo `stroke` dentro del SVG.

---

## 3. Información **confirmada** (fuentes públicas)

| Dato | Valor | Fuente |
|---|---|---|
| Nombre | Flora Botánica | Facebook / Instagram |
| Descriptor | «Espacio floral. Diseñadora profesional para tus momentos especiales» | Facebook |
| Categoría | Florista | Facebook |
| Dirección | Avenida José Martínez González, 60 · 03600 Elda (Alicante) | Facebook y Páginas Amarillas |
| Teléfono | 675 05 96 61 | Facebook y Páginas Amarillas |
| WhatsApp de encargos | 621 22 23 86 (`wa.me/34621222386`) | Enlace del perfil de Instagram |
| Email | florabotanica.21@gmail.com | Facebook |
| Instagram | @florabotanica.atelier · 1.057 seguidores | Instagram |
| Facebook | /florabotanicaelda · 310 seguidores | Facebook |
| Bio Instagram | «Bodas y Eventos / Flor natural, artificial y preservada / Encargos a través del enlace / Elda, Alicante» | Instagram |

**Ojo:** hay **dos números** publicados. La web usa el **621 22 23 86** para todos los botones de WhatsApp (es el que el propio perfil de Instagram indica para encargos) y el **675 05 96 61** como teléfono de tienda. Confirmar con el cliente cuál debe ser el principal.

### Servicios detectados (todos verificados)

- Ramos de flores y ramos personalizados
- Ramos de novia
- Centros de flores y composiciones
- Arreglos para iglesias y bodas
- Bodas y eventos (declarado como especialidad en su bio)
- Flor natural, **flor preservada/seca** y **flor artificial**
- Venta de plantas
- Entrega a domicilio (particulares y empresas)
- Encargos por WhatsApp

Su estilo floral, deducido de las publicaciones recientes: gypsophila, eustoma, peonía, lavanda, amaranto globoso y rosa, en cestas, centros y ramos de aire natural y paleta suave. La web está construida sobre ese lenguaje.

---

## 4. Datos **pendientes de confirmar** (marcados en la web)

Todos aparecen señalados dentro de la propia demo con un recuadro verde salvia de «Pendiente de confirmar», fácil de localizar y borrar.

1. **Horario de apertura** — Facebook dice «Siempre abierto», que no es real. Aparece como «Horario pendiente de confirmar» en el pie y en `contacto.html`.
2. **Reseñas** — los directorios se contradicen (3,8 / 5,0 / «sin calificación») y no hay reseñas con texto publicado. La portada lleva **tres tarjetas marcador** que hay que sustituir por reseñas reales de Google.
3. **Precios, plazos y radio de entrega** (`servicios.html`).
4. **Antelación de reserva, señal, desplazamiento y prueba del ramo de novia** (`bodas-eventos.html`).
5. **Nombre de la floristera, año de apertura y trayectoria** (`sobre-nosotros.html`).
6. **Formas de pago** (FAQ de `contacto.html`).
7. **Dominio definitivo** — las etiquetas `canonical`, `og:url` y los datos estructurados usan el provisional `https://www.florabotanicaelda.es/`.
8. **Política de privacidad y aviso legal** — los enlaces del pie apuntan de momento a `contacto.html`.

---

## 5. Imágenes

### Por qué no se usan fotos de Instagram

Se probó a integrar las fotografías del perfil [@florabotanica.atelier](https://www.instagram.com/florabotanica.atelier/) y **se descartó por calidad**: Instagram solo entrega 12 publicaciones a quien no ha iniciado sesión, y a un máximo de **640 px de ancho**. Ese tamaño se queda corto para las cabeceras a pantalla completa (necesitan 1.800 px) y va justo en los bloques grandes.

**La vía correcta es pedir a la clienta los archivos originales de cámara o móvil**, que tendrán resolución de sobra. Cuando los tengas, sustituir es directo: cambiar el `src` de cada `<img>` —y el `data-full` en la galería, que es la versión ampliada— por la ruta local, y actualizar el `alt`.

Para fotos verticales dentro de marcos apaisados hay tres clases de ayuda en el CSS: `.foc-alto`, `.foc-medio` y `.foc-bajo`, que suben o bajan el encuadre para que no se corte el motivo.

### Imágenes de banco

El logotipo es el **oficial** que aportaste, sin deformar ni recolorear: se integra sobre el fondo marfil mediante `mix-blend-mode: multiply`, que elimina visualmente su fondo.

Las fotografías **son de banco (Unsplash)**, elegidas una a una para que encajen con la paleta marfil, topo y verde salvia y con su estilo floral real. No se han usado imágenes de Instagram o Facebook porque son contenido protegido de la marca.

**Antes de enseñar la demo al cliente conviene sustituirlas por fotos propias.** Están enlazadas por URL; para cambiarlas basta con reemplazar el `src` (y el `data-full` en la galería) por la ruta de la foto real, por ejemplo `assets/images/ramo-01.jpg`, y actualizar el `alt`. Descargar las fotos a `assets/images/` tiene además la ventaja de que la web funcionará sin conexión.

Hay dos avisos de demo visibles (mosaico de Instagram de la portada y cabecera de la galería) que deben eliminarse al publicar.

---

## 6. Conversión

- **WhatsApp en todas partes:** cabecera, hero, cada tarjeta de servicio, galería, contacto, franjas CTA y botón flotante permanente en móvil.
- Los enlaces llevan **mensaje previo escrito** según el contexto («quería encargar un ramo personalizado», «consultar disponibilidad para la fecha de mi boda»…), lo que sube mucho la tasa de respuesta.
- El **formulario de contacto no necesita servidor**: compone el mensaje y lo abre en WhatsApp. Si el cliente prefiere recibirlo por correo, hay que sustituirlo por un endpoint real (Formspree, un PHP propio, etc.).
- **Instagram por encima de Facebook**, tal como pediste: bloque propio en la portada, botón en cabecera, galería y pie, e icono destacado en color; Facebook aparece solo en contacto y pie, con menos peso visual.

---

## 7. SEO local

- Títulos y meta descriptions únicos por página, dentro de longitud.
- Datos estructurados: `Florist` con dirección, teléfono, redes, zonas de servicio y catálogo de servicios en la portada; `BreadcrumbList` en las interiores; `FAQPage` en contacto.
- Open Graph completo, `canonical`, `alt` en todas las imágenes, un solo `H1` por página y enlazado interno entre secciones.
- Orientada a «floristería en Elda», «flores en Elda», «ramos de flores en Elda», «flores para bodas en Elda» y «decoración floral en Elda», con redacción natural y sin repetición forzada.

**Falta por hacer en producción:** `sitemap.xml`, `robots.txt`, verificación en Google Search Console y enlazar la web desde la ficha de Google y desde la biografía de Instagram.

---

## 7 bis. Profundidad de contenido

`servicios.html` y `bodas-eventos.html` están desarrolladas en profundidad, pensando tanto en el visitante como en el posicionamiento a medio plazo:

**Servicios (unas 2.600 palabras)** — nueve bloques largos, cada uno con su explicación, «qué incluye» y «para qué ocasiones»: ramos, flor preservada y seca, flor artificial, centros, plantas y regalos, ceremonias e iglesia, bodas, entrega a domicilio y empresas. Se añaden además una tabla de flor por temporada, un bloque de ocasiones típicas, el proceso paso a paso, siete preguntas frecuentes y las zonas de servicio.

**Bodas y eventos (unas 2.400 palabras)** — ocho bloques: ramo de novia, ceremonia, arcos y estructuras, mesas y banquete, prendidos, recepción, conservación del ramo y otros eventos. Más cuatro estilos florales para que la pareja se sitúe, un proceso de seis pasos, ocho preguntas frecuentes y zonas de montaje.

Ambas páginas incorporan índice de anclas al inicio, datos estructurados `FAQPage` propios y enlazado interno cruzado entre servicios, bodas y galería. Los textos están redactados en lenguaje natural, con detalle real de oficio (escalas, alturas, resistencia al calor, reaprovechamiento de piezas), que es lo que hace que una página se lea y se posicione, en vez de listar servicios sin más.

Ojo: todo lo que no está verificado —plazos, precios, señales, condiciones de prueba— aparece explícitamente como pendiente, sin inventar cifras.

---

## 8. Comprobaciones realizadas

- Las 6 páginas cargan sin errores de consola y sin recursos rotos.
- Todas las imágenes cargan (se detectaron y sustituyeron 4 que fallaban).
- Ningún enlace interno roto; navegación y pie idénticos en todas las páginas.
- Galería: filtros por categoría y lightbox con anterior/siguiente, cierre con Escape y navegación por teclado.
- Menú móvil a pantalla completa. **Se corrigió un fallo real**: el `backdrop-filter` de la cabecera creaba un bloque contenedor que impedía al menú ocupar toda la pantalla; ahora el desenfoque vive en un pseudo-elemento.
- Sin desbordamiento horizontal en móvil; todos los botones miden 44 px o más de alto.
- Si el JavaScript fallara, el contenido sigue siendo visible (no hay riesgo de página en blanco).
- Respeta `prefers-reduced-motion`.
- Datos estructurados válidos en las seis páginas y un solo `H1` por página.
- Archivos guardados en UTF-8 sin BOM.

### Segundo repaso móvil (390 px)

- Ninguna de las seis páginas desborda horizontalmente.
- **Se corrigieron los enlaces del pie, las migas y los datos de contacto**, que quedaban en 17–23 px de alto y eran difíciles de pulsar: ahora todos tienen 44 px de área táctil. Solo quedan por debajo los enlaces insertados dentro de un párrafo, donde aumentarlos rompería la lectura.
- Menú móvil a pantalla completa verificado también en las páginas nuevas: ocupa los 780 px de alto, bloquea el scroll de fondo y cierra al elegir destino.
- Las anclas del índice de servicios y bodas no quedan tapadas por la cabecera fija.
- Galería a dos columnas, filtros de 44 px y lightbox operativo en móvil.
- La tabla de temporada tiene scroll propio, sin arrastrar la página.
- Los ornamentos botánicos se reducen y bajan de opacidad en móvil.

---

## 9. Antes de enseñarla al cliente

1. Sustituir las fotos de banco por fotografías reales del atelier.
2. Rellenar el horario de apertura.
3. Cambiar las tres reseñas marcador por reseñas reales de Google.
4. Confirmar cuál de los dos teléfonos es el principal.
5. Eliminar los recuadros «Pendiente de confirmar» y las dos notas de demo.
6. Fijar el dominio definitivo y actualizar `canonical`, `og:url` y los datos estructurados.
