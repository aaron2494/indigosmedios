# INDIGO — Tres direcciones creativas

> Idea común a las tres: **INDIGO tiene que sentirse viva.**
> Detrás de cada campaña hay personas pensando, negociando, ejecutando y ajustando.
> El scroll no baja por una página: **cambia el estado de una escena.**

Prioridad de diseño: experiencia > narrativa > interacción > estética > información.

---

## CONCEPTO 1 — "EL MEDIO ESTÁ EN MOVIMIENTO"

### Concepto
**Idea central: el nombre se queda quieto, el mundo se mueve alrededor.**
La web se comporta como una pieza audiovisual en planos. INDIGO es el punto fijo —la
agencia, el criterio, los 20 años— y todo lo demás (pantallas, vía pública, streaming,
campañas) pasa, entra, sale y cambia a su alrededor. El usuario no baja: **atraviesa**.

### Experiencia
El usuario siente que está dentro de un montaje. Cada gesto de scroll es un "corte" o un
"travelling". Nunca ve una sección terminar y otra empezar: ve cómo un elemento de la
escena anterior se transforma en el protagonista de la siguiente (la palabra INDIGO se
convierte en ventana, la ventana en imagen, la imagen en galería, la galería en servicio).

### Scroll
- Todo el sitio es una **secuencia de escenas fijadas (pinned)** con GSAP ScrollTrigger +
  Lenis (scroll con inercia). El viewport casi nunca "se va": se transforma.
- Cada escena tiene un timeline con `scrub` (el progreso del scroll = el cabezal de
  reproducción). Si el usuario vuelve atrás, la película se rebobina.
- Tres gramáticas de scroll, cada una con una razón:
  1. **Profundidad (eje Z)** — para la apertura: entrar al universo.
  2. **Punto fijo + mundo que gira** — para Indigo y Servicios: el criterio permanece.
  3. **Horizontal** — para Experiencias: recorrer escala y volumen de trabajo.

### Home
1. Negro índigo profundo. Aparece **INDIGO** gigante, a sangre, con la palabra
   funcionando como máscara: dentro de las letras se ve material de campañas en movimiento.
2. Debajo, en editorial: *"Medios pensados para tu marca."*
3. Al hacer scroll, las letras crecen hasta que la "O" se vuelve una **ventana** que se
   abre y ocupa el viewport: entramos a la campaña.
4. Alrededor del nombre (ahora pequeño y anclado arriba, convertido en la navegación)
   empiezan a pasar en profundidad piezas de medios: vía pública, TV, streaming,
   pantallas, activaciones. Cada una con una etiqueta mínima tipo claqueta.
5. En el centro, un slot tipográfico cambia de palabra:
   Estrategia → Medios → Negociación → Seguimiento.
6. Cierra con *"Todo lo que una campaña necesita para funcionar, en un mismo equipo."* y
   un contador que corre hasta **20 años**.

### Indigo
- *"UN EQUIPO QUE ESTÁ CERCA."* se escribe por líneas con máscara.
- El texto de filosofía aparece frase por frase, nunca en bloque.
- Un slot fijo alterna los verbos **Planificamos / Negociamos / Gestionamos / Ajustamos**
  mientras la imagen de fondo cambia con cada verbo (el verbo "mueve" la escena).
- **Equipo:** los tres nombres son tipografía display gigante, uno por fila, como títulos
  de crédito. Al pasar el mouse, el retrato aparece siguiendo al cursor con inercia y el
  resto de los nombres se apaga. En mobile, cada nombre revela su retrato al entrar al
  viewport. Humano, editorial, sin cards.

### Experiencias
- Título pequeño y fijo: *"Marcas que confían en Indigo"*.
- **Galería horizontal pinneada**, sólo imágenes, con tamaños y alturas distintas (ritmo
  de montaje, no grilla). Cada imagen tiene parallax interno: el encuadre se mueve más lento
  que el marco.
- El cursor se vuelve un círculo con "→". La última imagen crece hasta ocupar la pantalla
  y esa imagen es el fondo del primer servicio: la transición ES el contenido.

### Servicios
- *"No vendemos espacios. Pensamos qué hacer con ellos."* — la palabra **espacios** se
  tacha y es reemplazada por **qué hacer con ellos**.
- Escena pinneada: una **palabra gigante fija** en el centro (ESTRATEGIA → NEGOCIACIÓN →
  ACCIÓN → SEGUIMIENTO) mientras imágenes de campañas pasan por detrás y por delante.
- Un marcador de capítulo cambia de **ANTES DE QUE LA CAMPAÑA SALGA AL AIRE** a
  **DURANTE Y ALREDEDOR DE LA CAMPAÑA**: el usuario siente el momento en que la campaña
  "sale".
- El texto de cada servicio entra en una columna lateral, corto, legible.

### Contacto
- El mundo se contrae: las imágenes vuelven a entrar en la "O" (rima con la apertura).
- *"¿Pensamos tu próxima campaña?"* + **WhatsApp** y **Mail** como dos gestos grandes,
  no un formulario.
- Un reloj en vivo de Buenos Aires y un estado ("Ahora: ajustando una pauta") recuerdan
  que del otro lado hay gente trabajando.

### Motion
- Easing con inercia (`expo.out`, `power3.inOut`), nada de bounce.
- Máscaras (`clip-path: inset()` y `circle()`), escalas lentas, reveals por línea.
- Regla: **una sola cosa protagonista en movimiento por momento.** El resto acompaña lento.

### Interacción
- Cursor custom que cambia de estado según lo que hay debajo (ver / arrastrar / escribir).
- Retratos que siguen al mouse. Imágenes con leve tilt.
- Índice lateral que marca capítulo y progreso; click = viaje con scroll suave.
- **Estado vivo** abajo a la izquierda: "● Planificando", "● Negociando", "● Ajustando"
  según la escena.

### Visual
- Tipografía display grotesca condensada para los gritos (INDIGO, verbos) + serif editorial
  itálica para las frases humanas + sans neutra para texto corrido.
- Color como sistema: fondo índigo-noche, papel crema para los momentos humanos, un único
  acento eléctrico (índigo luminoso) para estados activos. Fotos tratadas con duotono sutil
  para unificar material heterogéneo de campañas.
- Mucho espacio negativo; contraste brutal de escala (texto de 25vw junto a texto de 12px).

### Implementación
Next.js (App Router) + GSAP/ScrollTrigger (timelines con scrub y pin) + Lenis.
Cada escena es un componente con su propio timeline; el contenido vive en un archivo de
datos; `gsap.matchMedia` separa la narrativa desktop de la mobile y respeta
`prefers-reduced-motion`.

### Por qué está viva
Porque **nunca está quieta y nunca está fuera de control**: el nombre permanece mientras
todo cambia, igual que una agencia que sostiene el criterio mientras el mercado se mueve.
El estado vivo y el reloj dicen, sin decirlo, "estamos trabajando ahora".

---

## CONCEPTO 2 — "LA CAMPAÑA"

### Concepto
**Idea central: el usuario acompaña el nacimiento de una campaña de principio a fin.**
MARCA → ESTRATEGIA → NEGOCIACIÓN → MEDIOS → ACCIÓN → SEGUIMIENTO → RESULTADO.
Los servicios no se "listan": **suceden**.

### Experiencia
El usuario se siente del lado de adentro, en la mesa de trabajo. Ve una campaña ficticia
("Lanzamiento — Marca X") pasar de un brief en papel a una pauta al aire, y después a un
aprendizaje. Al final entiende qué hace Indigo porque **lo vio hacerlo**.

### Scroll
- Una **línea de tiempo vertical** (un hilo índigo) recorre todo el sitio y se dibuja con el
  scroll (`stroke-dashoffset`). Es el hilo de la campaña.
- En cada etapa el hilo se "anuda": la composición cambia de layout completo (no sólo de
  contenido). Cada etapa tiene su propia puesta en página, como pliegos de una revista.
- Un contador de estado en la esquina: **Etapa 03/07 — Negociación · Día 12**.
  El tiempo de la campaña avanza con el scroll (Día 1 → Día 90).

### Home
- Una hoja en blanco: *"Toda campaña empieza con una marca."* Un cursor de texto titila.
- Se escribe: *"Medios pensados para tu marca."* Debajo aparecen, como notas al margen,
  las cuatro palabras: Estrategia. Medios. Negociación. Seguimiento.
- Detrás, fotos de marcas reales en la vida real (vía pública, pantallas) aparecen como
  "referencias pegadas" en un tablero. Dato: **20 años** como sello en el borde.

### Indigo
- Etapa MARCA: *"Conocemos las marcas con las que trabajamos."* Aparecen post-its,
  subrayados y anotaciones a mano sobre el texto, firmadas por **María José, Martina y
  Luna**. El equipo aparece como **autoras de las anotaciones**, no como fotos carnet.
- Al hacer hover sobre una anotación, se revela quién la escribió y su retrato.

### Experiencias
- Etapa RESULTADO: la campaña ficticia se funde con campañas reales. Un **muro de
  resultados** (sólo imágenes) que se ordena con el scroll: primero caótico, después
  alineado, como una pauta que encontró su forma. *"Marcas que confían en Indigo."*

### Servicios
- *"Antes de salir al aire."* → PLANIFICAMOS (el brief se convierte en un mapa de medios
  hecho de fotos recortadas) → NEGOCIAMOS (dos columnas: tarifa tachada / oportunidad
  encontrada; la imagen cambia de formato) → *"Al aire."* (flash de corte: la composición
  explota a pantalla completa) → ACTIVAMOS (una activación en video) → AJUSTAMOS (el layout
  se reacomoda en vivo mientras el usuario scrollea: los bloques cambian de tamaño, como una
  pauta que se optimiza). Cierra con el "resumen de lo aprendido" como una hoja final.

### Contacto
- *"Tu campaña empieza acá."* El hilo índigo termina en un punto que late: WhatsApp.
  Mail debajo. La línea de tiempo vuelve a Día 1.

### Motion
- Dibujo de líneas, cambios de layout con FLIP (Motion `layout`), anotaciones que se
  escriben, recortes que se pegan. Ritmo pausado, como de proceso.

### Interacción
- Hover sobre anotaciones (autoría). Toggle "tarifa / oportunidad" en Negociación.
- En Ajustamos, el usuario puede arrastrar un control y ver cómo el layout se reacomoda.

### Visual
- Estética de mesa de trabajo editorial: papel, grafito, recortes, una tinta índigo como
  único color. Serif editorial + mono para los estados (Día 12, Etapa 03).

### Implementación
Next.js + Motion (layout animations/FLIP, `useScroll`) + SVG para el hilo. Cada etapa es un
componente con su propio layout; un store mínimo (Zustand) guarda la etapa actual para el
contador y la navegación.

### Por qué está viva
Porque el usuario **ve a gente trabajando**: anota, tacha, negocia, ajusta. El tiempo
corre (Día 1 → Día 90). La web no muestra resultados: muestra proceso.

---

## CONCEPTO 3 — "EL MUNDO INDIGO"

### Concepto
**Idea central: un territorio para explorar, no una página para leer.**
Un collage vivo de campañas, pantallas, nombres, titulares y fragmentos. Cada elemento es
una puerta: una foto abre Experiencias, un nombre abre al equipo, una frase revela un
servicio.

### Experiencia
Se siente como una revista digital que es también una instalación. El usuario deambula,
curiosea, descubre. No hay un orden obligatorio, pero hay un **recorrido sugerido** para
quien sólo scrollea.

### Scroll
- **Scroll mapeado a un lienzo 2D**: la rueda desplaza diagonalmente por un plano mayor al
  viewport (canvas de ~300vw × 300vh). El mouse genera parallax por capas (fondo lento,
  primer plano rápido).
- Arrastrar = explorar libremente. Scroll = seguir el recorrido curado.
- Al hacer click en una "puerta", transición cinematográfica: el elemento crece a pantalla
  completa (View Transitions / FLIP) y se convierte en la escena de esa sección.

### Home
- Collage en reposo con micro-deriva (todo respira). En el centro, en tipografía enorme:
  *"Medios pensados para tu marca."* Rodeando: una pantalla LED, un cartel de vía pública,
  un frame de streaming, un micrófono de radio, una activación. Sin explicar nada, el
  usuario ya entiende el alcance.

### Indigo
- Tres nombres flotan en el collage como titulares: **María José Ripa**, **Martina López
  Adam**, **Luna Valbuena**. Al acercarse, cada nombre se abre en una "página de revista"
  con retrato grande, una frase propia y los verbos del equipo. *"Un equipo que está
  cerca."* aparece como pull-quote.

### Experiencias
- Una foto del collage se agranda a pantalla completa y se vuelve una **secuencia
  cinematográfica**: imágenes a sangre que se suceden con cortes y máscaras, sin texto.

### Servicios
- Frases sueltas del collage: *"No vendemos espacios."* Al hacer hover, la frase se
  completa: *"Pensamos qué hacer con ellos."* y detrás aparece el servicio correspondiente.
  Cuatro frases, cuatro servicios, agrupadas en dos islas: ANTES / DURANTE.

### Contacto
- Siempre presente como un sticker flotante ("Escribinos") que sigue al usuario por el
  mundo. Al final del recorrido curado, el collage se aleja (zoom out) y queda sólo el
  sticker, que se expande en WhatsApp + Mail.

### Motion
- Deriva permanente muy lenta, parallax por capas, zoom in/out cinematográficos,
  transiciones de expansión de elementos.

### Interacción
- Cursor como lupa/lente que revela capas ocultas (una foto debajo de otra).
- Hover que completa frases, nombres que se abren, drag para explorar.
- Navegación minimalista: un mini-mapa en la esquina que muestra dónde estás en el mundo.

### Visual
- Grids rotos, asimetría, recortes, tipografía gigante mezclada con texto diminuto,
  contraste de fotografía cruda con tipografía muy cuidada. Fondo papel / fondo noche
  alternando por "zonas" del mundo.

### Implementación
Next.js + Motion (drag, springs, layoutId para transiciones) o WebGL ligero
(OGL / R3F) para el plano infinito si el volumen de imágenes lo pide. Fallback mobile:
el mundo se convierte en un feed vertical editorial con las mismas puertas.

### Por qué está viva
Porque **respira** aunque no toques nada, y responde a todo lo que tocás. Es un
ecosistema de medios, personas y relaciones: exactamente lo que es Indigo.

---

## Qué hace diferente a cada uno

| | 1 · El medio está en movimiento | 2 · La campaña | 3 · El mundo Indigo |
|---|---|---|---|
| Metáfora | Montaje audiovisual | Proceso / mesa de trabajo | Territorio / revista-instalación |
| Rol del usuario | Espectador que atraviesa | Testigo del proceso | Explorador |
| Scroll | Escenas pinneadas con scrub, eje Z + horizontal | Hilo vertical + cambios de layout por etapa | Desplazamiento 2D + drag libre |
| Qué permanece | El nombre INDIGO | El hilo de la campaña | El collage |
| Carácter | **Más narrativo-cinematográfico** | **Más narrativo** | **Más experimental** |

- **Más experimental:** Concepto 3 — rompe la linealidad del scroll.
- **Más editorial:** Concepto 1 — tipografía como protagonista, montaje de revista en movimiento.
- **Más narrativo:** Concepto 2 — cuenta una historia con principio, nudo y resultado.

---

## Estructura de la Demo 1 (implementada en este repo)

Una única escena continua dividida en **actos** (no secciones):

| Acto | Ancla de nav | Qué pasa | Estado vivo |
|---|---|---|---|
| 0 · Apertura | HOME | INDIGO-máscara → la "O" se abre como ventana | Pensando |
| 1 · Órbita de medios | HOME | Medios pasan en profundidad; slot de palabras; 20 años | Planificando |
| 2 · Equipo cerca | INDIGO | Líneas con máscara, verbos que cambian la imagen, créditos del equipo | Conversando |
| 3 · Montaje | EXPERIENCIAS | Galería horizontal pinneada, sólo imágenes | Activando |
| 4 · Palabra fija | SERVICIOS | Tachado "espacios"; palabra gigante fija; Antes → Durante | Negociando / Ajustando |
| 5 · Cierre | CONTACTO | El mundo vuelve a la "O"; WhatsApp + Mail + reloj vivo | Disponibles |

Arquitectura:

```
src/
├── app/                 layout, page, estilos globales
├── content/indigo.ts    todo el copy y el material visual (una sola fuente)
├── animation/           registro de GSAP, easings, helpers de motion
├── components/
│   ├── layout/          SmoothScroll (Lenis ↔ ScrollTrigger)
│   ├── navigation/      SceneIndex (índice lateral + progreso), LiveStatus
│   ├── ui/              Cursor, Media, SplitLines
│   └── scenes/          un componente por acto, cada uno dueño de su timeline
└── hooks/               useSceneStatus, useClock
```

---

## La web (home) — ajustes tras la devolución de Indigo

La home parte de la Demo 1 y toma piezas de la Demo 2:

| Sección | Qué cambió |
|---|---|
| General | Scroll y cursor más ágiles; recorridos fijados mucho más cortos (~10 pantallas en total). Barra de secciones arriba con el logo y el hilo de progreso al costado (Demo 2) con los mismos nombres. Botón directo a WhatsApp siempre visible. Violeta de Indigo en lugar del rojo. Títulos más chicos y menos condensados; itálica más calma (Newsreader). El cursor es el isotipo. |
| Indigo | El texto se completa solo al llegar. "No trabajamos con fórmulas cerradas": con un solo scroll aparecen los verbos, de a uno y uno abajo del otro. El equipo, como fotos firmadas (Demo 2), con "Majo". |
| Experiencias | Base: "Al aire" de la Demo 2. Pared de pantallas, cada una con su título; las fotos se turnan y se mueven solas. |
| Servicios | Sin fotos ni columnas: título + subtítulo, y al tocar se abre la explicación. |
| Contacto | Sin la transición de fotos. WhatsApp 11 3823-1600 y los mails de Luna y Martina. |

Pendientes de material: logo e isotipo oficiales (`public/brand/`), foto de CABA para la
entrada por la O (`home.entry` en `src/content/indigo.ts`), y fotos y nombres reales de las
experiencias (`experiencias.items`).
