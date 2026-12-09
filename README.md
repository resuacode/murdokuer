# Murdokuer

Generador de pasatiempos detectivescos para imprimir, al estilo de los «sudokus de
asesinatos». Cada caso es el plano de una casa dividido en habitaciones, con muebles,
varias personas sospechosas y una víctima, todas representadas con emojis.

## Reglas del pasatiempo

1. Cada persona (sospechosos y víctima) ocupa una casilla: en cada fila y en cada
   columna hay exactamente una persona.
2. Se puede estar en sillas, sofás y camas, pero no en casillas con plantas,
   estanterías, televisiones o pianos.
3. «Junto a» significa en una casilla contigua (no en diagonal) de la misma habitación.
4. Todas las pistas son ciertas. La persona culpable es la única que está a solas con
   la víctima en una habitación.

El generador ([src/puzzle.js](src/puzzle.js)) crea el plano, coloca a las personas,
elige pistas y comprueba con un solucionador que el caso tiene una única solución.
Cada caso sale de una semilla (el número de expediente): el mismo nivel y la misma
semilla dan siempre el mismo caso. Hay cinco niveles:

| Nivel   | Plano | Personas | Pistas |
|---------|-------|----------|--------|
| Fácil   | 4 × 4 | 4 | Directas: habitación, mueble, fila, columna, esquina |
| Media   | 5 × 5 | 5 | Añade «junto a», «no estuvo en», «misma habitación», paredes y recuentos |
| Difícil | 6 × 6 | 6 | Sin filas ni columnas; añade norte/sur/este/oeste, diagonales, «a solas», «habitaciones distintas» |
| Experto | 7 × 7 | 7 | Añade distancias exactas («justo una fila más al norte») y habitaciones vacías |
| Maestro | 8 × 8 | 8 | Todas las anteriores, con más peso para las pistas de relación |

## Dos formas de jugar

- **En papel:** la portada descarga un PDF A4 horizontal de dos hojas: el caso (reglas,
  pistas, plano e implicados) y el solucionario. El pie de la primera hoja enlaza al
  mismo caso en línea.
- **Cuadernillo:** varios casos en un solo PDF (de 2 a 30 según el nivel, o una mezcla
  de fácil a maestro). Cada caso ocupa una página y su solución la siguiente, para
  imprimir a doble cara (volteo por el borde corto) con la solución en el reverso. Los
  límites (30 fácil/media, 25 difícil, 15 experto, 10 maestro, 20 mezcla) mantienen la
  espera en pocos segundos; se generan en paralelo con varios Web Workers, con barra de
  progreso y opción de cancelar.
- **En línea** (`jugar.html?nivel=…&caso=…`): se elige a una persona (o teclas 1–8) y se
  toca su casilla; con «Descartar» (tecla X o clic derecho) se tachan casillas. Marca
  las filas y columnas repetidas y, si se quiere, las pistas incumplidas. Incluye
  deshacer, comprobar, ayudas, ver la solución, descargar el PDF y copiar el enlace.
  Al completar el plano se acusa a la persona culpable. El avance se guarda en el
  navegador.

## Eventos de temporada (edición especial)

En ciertas fechas aparece una **edición especial** con su propio escenario, personajes,
muebles, títulos e historia, y tres niveles: fácil (5 × 5), media (7 × 7) y difícil (9 × 9).
Se juega en línea o se descarga en PDF como siempre, y también tiene opciones en el cuadernillo.

| Evento | Fechas (ambos días incluidos) | Escenario |
|---|---|---|
| Nadal | 1 dic – 15 ene | Casa familiar en Noiteboa |
| Samaín | 1 oct – 15 nov | Casa vella e cemiterio |
| Verán | 1 jul – 1 sep | Praia e cámping |
| Volta ao cole | 1 sep – 20 sep | Colexio (relato de roubo, non de asasinato) |
| Entroido | 1 feb – 1 mar | Vila en festa |
| Letras Galegas | 1 may – 1 jun | Biblioteca e imprenta (personaxes ficticios) |

- **Relato:** cada caso de evento trae una introducción de tres párrafos (con la víctima de ese
  caso), pistas presentadas por fuentes temáticas («Segundo as pegadas na neve, …», «Polas
  manchas de xiz no chan, sábese isto: …») y un epílogo que cuenta cómo pasó. Los textos están
  en [src/i18n/stories/](src/i18n/stories/). El orden de las fuentes sale del número de caso, así
  que es el mismo en todos los idiomas.
- **PDF de los eventos (4 páginas, 2 hojas a doble cara):** 1) introducción, reglas e
  implicados; 2) pistas y plano; 3) notas del detective con un plano en blanco para hacer
  pruebas; 4) solución con el epílogo. En el cuadernillo, cada caso de evento ocupa sus 4 páginas.
- **Letras Galegas y la persona homenajeada:** en [src/events.js](src/events.js), `honorees`
  asigna a cada año su homenajeado (`2027: 'neira'`, Xosé Neira Vilas). Esa edición usa textos
  propios (`honorees` en src/i18n/stories): una exposición de homenaje en la que roban un
  ejemplar de la primera edición de «Memorias dun neno labrego» (1961). El autor no es un
  personaje del caso. Los años sin homenajeado configurado usan el texto genérico. Cada caso
  guarda su edición (`?edicion=2027` en el enlace), así que un PDF impreso sigue mostrando el
  mismo texto. Para un año nuevo basta con añadir `2028: 'id'` y sus textos en los cinco idiomas.
- Volta ao cole y Letras Galegas son relatos de robo, no de asesinato.
- **Activar o desactivar:** cambia `enabled` del evento en [src/events.js](src/events.js) y
  vuelve a desplegar. Ahí también están las fechas, el color y el emoji de cada evento.
- **Solapes:** solo se muestra un evento a la vez; si dos coinciden, gana el que acaba de
  empezar (el 1 de septiembre ya es Volta ao cole).
- **Previsualizar** fuera de fecha: añade `?evento=samain` (o `nadal`, `veran`, `volta`,
  `entroido`, `letras`) a la dirección de la portada o del juego.
- **Estilo temático:** durante un evento toda la web cambia de paleta y lleva una decoración de
  fondo propia (copos de nieve que caen en Nadal, lunas y murciélagos en Samaín, olas en Verán,
  papel pautado en Volta ao cole, confeti en Entroido y letras en Letras Galegas). Está en
  [src/event-themes.css](src/event-themes.css): cada tema redefine las variables de color de
  [src/style.css](src/style.css). La animación de la nieve se desactiva si el sistema pide
  reducir el movimiento. Con `?evento=none` se ve la web sin tema aunque haya un evento activo.
- Los enlaces de un caso de evento (por ejemplo, los de un PDF impreso) siguen funcionando
  cuando el evento ya ha terminado.

Los escenarios están en [src/themes.js](src/themes.js) (solo identificadores y emojis) y sus
textos en [src/i18n/events/](src/i18n/events/). Los términos gallegos nuevos se comprobaron en
el Dicionario da RAG (p. ej. «sancristán» y «rapsodo» son las formas recomendadas, «arañeira»
para la tela de araña; «coveiro», «murga», «elfa» o «xeadeira» no figuran y no se usan).

## Idiomas

La web, el juego en línea y los PDF están en **gallego** (idioma por defecto), español,
inglés, francés y portugués europeo. El idioma se elige en el desplegable de la barra
superior, se recuerda en el navegador y viaja en los enlaces de cada caso (`?lang=`), de
modo que un PDF descargado en gallego enlaza al mismo caso en gallego.

El generador no produce texto: guarda identificadores (habitaciones, personas, muebles,
título) y las pistas como datos. Cada idioma ([src/i18n/locales](src/i18n/locales)) tiene
su propia gramática (género, contracciones, números en femenino, elisión en francés), así
que el mismo caso se puede leer en cualquier idioma.

Notas de localización:

- **Gallego** (norma RAG): términos comprobados en el Dicionario da RAG: «cela» para cada
  casilla (no «casa», que aquí sería ambiguo), «faiado», «estante», «leste», «ligazón»,
  «invernadoiro», «vítima». Sin preposición «a» ante complemento directo de persona y sin
  signos de apertura de interrogación o exclamación.
- **Portugués** europeo (AO 1990): «divisão» para cada habitación, «quadrícula» para cada
  casilla y «mapa» en lugar de «planta» para no confundirlo con el objeto.
- **Francés**: «vous», espacio de no separación ante «: ? !» y comillas « ».
- **Inglés** británico.

[test/i18n.test.js](test/i18n.test.js) comprueba que todos los idiomas tienen los mismos
textos que el gallego, que cada tipo de pista da una frase completa en cada idioma y que
no se mezclan formas castellanas o portuguesas en el gallego (ni gallegas en el portugués).

## Estructura

| Archivo | Contenido |
|---|---|
| [src/puzzle.js](src/puzzle.js) | Generador, pistas y solucionador (sin DOM) |
| [src/game.js](src/game.js) | Reglas de una partida en línea (sin DOM) |
| [src/board.js](src/board.js) | Reglas, textos y pintado del plano compartidos |
| [src/pdf.js](src/pdf.js) | PDF con jsPDF (los emojis se insertan como imágenes) |
| [src/i18n/](src/i18n/) | Idioma activo, desplegable y textos de cada idioma |
| [src/booklet.js](src/booklet.js) | Límites, reparto de niveles y estimación de tiempo de los cuadernillos |
| [src/generate.js](src/generate.js), [src/puzzle.worker.js](src/puzzle.worker.js) | Generación en un Web Worker para no bloquear la página |
| [src/main.js](src/main.js), [index.html](index.html) | Portada y descargas |
| [src/play.js](src/play.js), [jugar.html](jugar.html), [src/play.css](src/play.css) | Juego en línea |

## Desarrollo

Requiere Node.js 22.

```sh
npm ci
npm run dev
```

La aplicación local está disponible en la dirección que muestra Vite, bajo
`/murdokuer/`. Para comprobar el generador y compilar:

```sh
npm test
npm run build
```

## Publicación

Cada push a `master` ejecuta las pruebas, compila y publica el resultado con
GitHub Actions. En los ajustes del repositorio, selecciona **GitHub Actions**
como origen de Pages. Para servir la aplicación en
<https://resuacode.es/murdokuer/>, el dominio personalizado `resuacode.es`
debe estar configurado y verificado en el sitio de GitHub Pages de la cuenta,
con su DNS correspondiente. La aplicación usa `/murdokuer/` como ruta base.
