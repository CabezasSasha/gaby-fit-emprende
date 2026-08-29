# Una pausa para mirar tu estudio — Formulario web

Formulario web basado en la carpeta de conversación "Una pausa para mirar tu
estudio", pensado para que las dueñas de estudios de Pilates lo completen
online, **bloque por bloque**, y que las respuestas lleguen automáticamente
por correo electrónico.

## Archivos del proyecto

```
index.html      → Estructura y contenido del formulario (las 17 secciones + envío)
estilo.css      → Todo el diseño visual (colores, tipografías, layout)
formulario.js   → Navegación por bloques y envío del formulario por correo
README.md       → Este documento
```

Los tres archivos (`index.html`, `estilo.css`, `formulario.js`) tienen que
estar **en la misma carpeta**, con esos nombres exactos, porque `index.html`
los referencia por su nombre de archivo.

## Cómo abrirlo

No necesita instalación ni servidor: alcanza con hacer doble clic en
`index.html` para abrirlo en el navegador. También se puede subir la carpeta
completa a cualquier hosting simple (por ejemplo Netlify, GitHub Pages, o un
hosting tradicional) para compartirlo con un link.

## Cómo funciona la navegación

El formulario muestra **un bloque a la vez** (cada una de las 17 secciones de
la carpeta original, más el bloque final de envío):

- Abajo de cada bloque hay una barra fija con los botones **Atrás** y
  **Siguiente**.
- En el último bloque, el botón "Siguiente" cambia a **"Enviar carpeta por
  correo"**.
- Arriba, en el encabezado, una fila de barras ("resortes") se va iluminando
  a medida que se avanza de bloque, a modo de indicador de progreso.

Todos los campos completados en los distintos bloques viajan juntos en un
único envío al llegar al final — no se manda nada hasta tocar "Enviar".

## Cómo funciona el envío por correo

El formulario envía las respuestas usando **FormSubmit**
(https://formsubmit.co), un servicio gratuito que permite mandar los datos de
un formulario HTML directo a una casilla de correo, sin necesidad de programar
un backend propio.

Esto está definido en `index.html`, en esta línea:

```html
<form id="studioForm" action="https://formsubmit.co/gptrainner57@gmail.com" method="POST">
```

**Importante — primer envío:** la primera vez que alguien complete y envíe el
formulario, FormSubmit le manda un correo de confirmación a
`gptrainner57@gmail.com` pidiendo activar la recepción de ese formulario. Una
vez que se confirma ese único mail (clic en el link de confirmación), todos
los envíos siguientes llegan directo a la bandeja de entrada, sin pasos
extra.

### Cambiar la casilla de destino

Para que las respuestas lleguen a otro correo, en `index.html` hay que
reemplazar la dirección en esa misma línea del `action` y en el atributo
`_subject` no hace falta tocar nada más.

## Personalización

- **Colores y tipografías:** todo está centralizado en `estilo.css`, en las
  variables al principio del archivo (`--bg`, `--ink`, `--moss`, `--clay`,
  etc.).
- **Textos y preguntas:** se editan directamente en `index.html`; cada
  pregunta es un bloque `<div class="field">` con su etiqueta, y las opciones
  de selección múltiple son grupos de `<label class="opt">`.
- **Agregar o quitar un bloque:** cada sección está envuelta en
  `<section class="card step" data-sec>...</section>`. Agregar o eliminar una
  de estas secciones actualiza automáticamente la navegación y el contador de
  bloques (`formulario.js` cuenta los bloques presentes, no hace falta
  numerarlos a mano).

## Confidencialidad

El formulario no guarda las respuestas en ningún servidor propio: viajan
directamente del navegador de quien lo completa hacia FormSubmit, que las
reenvía por correo. Si se necesita además guardar una copia en una base de
datos, es un paso adicional que se puede sumar más adelante.