# Samara Antigüedades · PWA V1.0.2

Escaparate complementario a https://www.lamparasamara.es/ — no modifica la web original ni su dominio. Diseño y desarrollo: Antonio Guardia (antonio_guardia@hotmail.com). Tecnología e IA, al servicio del trabajo real.

## Arranque y publicación
- Sitio estático sin dependencias de ejecución, backend ni cuentas. Servir desde raíz o subdirectorio HTTPS. En local: `python3 -m http.server 8000`, abrir http://localhost:8000/.
- GitHub Pages: Settings → Pages → Deploy from a branch → main / (root) → Save. No añadir CNAME ni cambiar DNS durante la demo.
- Las rutas relativas permiten renombrar el repositorio. La caché y las preferencias de cada origen no se sincronizan con otros dispositivos.
- `data/empresa.json`: datos de empresa, web, ubicación, versión, WhatsApp. Se ha usado el primer teléfono comercial publicado (+34 677 608 605); comprobar que recibe WhatsApp antes de enseñar al cliente. No se ha enviado mensaje.
- `data/catalogo.json`: identificadores, categorías, texto ES/EN, imágenes originales optimizadas. Cada ficha es una vista de referencia, no necesariamente una pieza disponible a la venta. No hay fechas ni atribuciones inventadas. La galería tiene 17 fichas.
- `data/videos.json`: lista vacía hasta recibir archivos de vídeo. Para añadir un vídeo local, definir objetos con `{"title":{"es":"Título","en":"Title"},"src":"assets/videos/nombre.mp4"}`. Los vídeos no se precachean por defecto.
- Las fotografías son copias optimizadas de las proporcionadas; el logotipo se extrae de la referencia suministrada y se adapta cromáticamente. No se han alterado caras ni reconstruido lámparas.
- Para un nuevo lanzamiento: actualizar número en empresa.json y el nombre de caché en sw.js; añadir a FILES los recursos locales que deban consultarse offline. El nuevo worker espera aprobación mediante el aviso de actualización.
- Para revertir, publicar el código anterior con un identificador de caché nuevo. No borrar archivos de origen. El almacenamiento no es una copia de seguridad.
- Se omiten comparativas antes/después cuando no hay confirmación de estado y correspondencia. Se ofrecen varias vistas de un mismo trabajo cuando es reconocible.

## Seguridad
Política CSP en meta, scripts y recursos locales, sin permisos de dispositivo, sin analítica ni formularios; acceso a WhatsApp y Maps mediante enlaces externos (requieren conexión). Caché acotada al scope y a recursos precargados; el navegador puede eliminarla. No se garantiza ausencia de falsos positivos. No se han contratado servicios ni cambiado registros DNS. Los encabezados HTTP dependen del proveedor.

## Verificación
`python3 tests/check.py` y `node --check app.js && node --check sw.js`.
Prueba navegable opcional: con Playwright instalado, navegador Chromium disponible (variable CHROMIUM), servidor local y TEST_URL configurado, ejecutar `node tests/smoke.cjs`. Realizar pruebas físicas Android/iOS, aviso de actualización, reputación de URL y contacto WhatsApp antes de difusión comercial. Los tests estáticos no sustituyen estas comprobaciones.

## Siguientes mejoras (aplazadas)
Pasaporte digital, asistente de presupuestos, favoritos, catálogo adicional en otros idiomas. Validar años de experiencia, segundo local y número de WhatsApp con Samara. El alcance internacional no presupone cobertura logística concreta.

Comprobaciones realizadas en V1: comprobación estática, decodificación de imágenes y simulación unitaria del ciclo del service worker. Prueba Chromium completa pendiente: el binario del navegador no estaba disponible en el entorno de construcción. No se afirma que la instalación física, modo avión real o reputación de URL hayan sido verificados.


### V1.0.1 — Galerías responsive
Corrección de alturas intrínsecas en el taller y la historia familiar; encuadre sin recortes y una columna de taller en móviles. Se conserva cada fotografía original. Nueva caché del service worker.

### V1.0.2 — Fotografías con proporción original
Se eliminan los marcos de relación fija de taller e historia. Cada imagen usa sus dimensiones naturales, con un límite de altura y una tarjeta por fila en pantalla estrecha; no hay recortes ni rellenos dentro de las fotos. CSS versionado para distinguir el recurso actualizado de la caché anterior. Se mantiene la aprobación explícita para actualizar la PWA.
