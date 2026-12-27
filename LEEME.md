# MyFitString · versión 0.5.1

App web para registrar entrenos, rutinas, peso corporal y comidas. HTML, CSS y JavaScript sin dependencias ni compilación. Los datos se guardan en el navegador (localStorage).

## Cómo abrirla con Live Server (VS Code)

1. Descarga la carpeta `myfitstring` (o el `.zip` y descomprímelo).
2. En VS Code: **Archivo → Abrir carpeta…** y elige `myfitstring`.
3. Si no tienes la extensión, instala **Live Server** (Ritwick Dey).
4. Clic derecho sobre `index.html` → **Open with Live Server** (o el botón **Go Live** abajo a la derecha).
5. Se abrirá en `http://127.0.0.1:5500/`.

## Usarla en el móvil (gimnasio, sin el PC)

La app es instalable (PWA): una vez abierta desde una dirección `https`, se instala en la pantalla de inicio y funciona **sin conexión**.

### 1. Publicarla gratis con Netlify Drop (5 minutos, sin programar)
1. Entra en **https://app.netlify.com/drop** desde el PC.
2. Arrastra la carpeta `myfitstring` entera (la que contiene `index.html`) a la página.
3. En unos segundos te da un enlace tipo `https://nombre-raro.netlify.app`.
4. Crea una cuenta gratuita (con Google o email) para que el sitio no caduque. En *Site configuration → Change site name* puedes ponerle un nombre más fácil, por ejemplo `myfitstring-javi.netlify.app`.

### 2. Instalarla en el móvil
- **Android (Chrome):** abre el enlace → menú ⋮ → *Instalar aplicación*.
- **iPhone (Safari):** abre el enlace → botón Compartir → *Añadir a pantalla de inicio*.

Se abre a pantalla completa con su icono, como una app normal.

### 3. Actualizarla cuando hagamos cambios
En Netlify, entra en tu sitio → pestaña **Deploys** → arrastra otra vez la carpeta nueva. El móvil coge la versión nueva la próxima vez que abras la app con conexión.

### Importante sobre los datos
- Los datos se guardan **en el móvil**, no en Netlify. El enlace es público pero nadie más ve tus entrenos.
- El PC y el móvil tienen datos separados. Para pasarlos: Ajustes → Exportar en uno, Importar en el otro.
- Haz una copia (Exportar) de vez en cuando por si cambias de móvil o borras los datos del navegador.

## Estructura

```
index.html          Esqueleto y navegación inferior
manifest.webmanifest  Datos de la app instalable (nombre, iconos, colores)
sw.js               Service worker: modo sin conexión (sube VERSION al cambiar archivos)
icons/              Iconos de la app
css/styles.css      Estilos (tema oscuro, móvil primero)
js/data.js          Músculos, tipos de registro, ejercicios de tus rutinas y rutinas iniciales
js/catalog.js       Catálogo ampliado de gimnasio (~90 ejercicios) y errores comunes
js/illustrations.js Demostraciones animadas (vista lateral y frontal) y mapa muscular (SVG)
js/store.js         Guardado en localStorage y consultas de historial / 1RM
js/charts.js        Gráfica de línea con tooltip
js/nutrition.js     Nutrición: registro de comidas y cálculo de calorías con foto (API de Claude)
js/app.js           Pantallas, rutas (#/...) y entreno en directo
```

## Sobre las demostraciones

Las animaciones están dibujadas por la propia app (SVG), así que funcionan **sin conexión** en el gimnasio, pesan casi nada y no tienen problemas de derechos de autor. No se incrustan vídeos de terceros: el botón "Ver vídeos con personas reales" abre una búsqueda en YouTube para quien quiera verlo grabado.

## Qué incluye

- **Rutinas**: tus Días A, B y C, las dos semanas de resistencia y los Días A y B de la Pre-temporada 2027 ya cargados (si ya usabas la app, aparecen solos al actualizar sin tocar tus datos). Crear, editar, duplicar y borrar. Contrastes/superseries enlazados.
- **Entreno en directo**: cronómetro, columna "Anterior" con lo que hiciste la última vez, autorrelleno al marcar ✓, temporizador de descanso con aviso, 80% de tu 1RM estimado, récords personales al terminar. Si recargas la página, el entreno sigue ahí.
- **Ejercicios**: 129 ejercicios (los de tus rutinas + catálogo estándar de gimnasio por grupo muscular). Buscador sin tildes y filtros por músculo y material. Cada ficha trae:
  - **Demostración en movimiento** del ejercicio con reproductor: pausa, cámara lenta (1×, ½×, ¼×), la fase en la que está ("Baja controlado", "Empuja…") y el músculo principal resaltado en el muñeco.
  - Mapa muscular, cómo se hace paso a paso, consejo y **errores comunes**.
  - Enlace a **vídeos con personas reales** en YouTube (necesita conexión).
  - Tu progreso (gráfica de 1RM estimado). Puedes crear ejercicios propios con su animación y sus errores comunes.
- **Historial**: calendario de constancia y detalle de cada sesión.
- **Peso**: registro diario, gráfica con rangos, cambios en 30 días y objetivo.
- **Comida (nutrición)**: registro diario de comidas con calorías y macros (proteínas, hidratos, grasas), objetivos diarios, anillo de calorías, gráfica de los últimos 7 días y botón para repetir comidas recientes.
  - **📷 Foto del plato**: haces la foto, añades detalles si quieres ("poco aceite", "150 g de pollo") y Claude estima cada alimento con sus gramos, calorías y macros. Lo revisas antes de guardar: si cambias los gramos de un alimento, sus calorías y macros se recalculan.
  - **✍️ Describir**: lo mismo escribiendo lo que has comido, sin foto.
  - **➕ A mano**: sin IA y sin conexión.
- **Ajustes**: clave de la API de Claude para la nutrición, copia de seguridad (exportar/importar JSON) y borrar datos.

## Cálculo de calorías con foto sin clave (app de Claude)

Si no tienes clave de la API, puedes usar tu suscripción de Claude (Pro). La suscripción no da acceso a la API, así que la foto se analiza en la app de Claude y la respuesta se pega en MyFitString:

1. Pestaña **Comida** → **📷 Foto del plato** → elige o haz la foto (puedes añadir detalles, p. ej. «poco aceite»).
2. Pulsa **Compartir con Claude** y elige la app de Claude. Si tu móvil no deja compartir, pulsa **Copiar y abrir Claude** y adjunta la foto allí. En los dos casos las instrucciones se copian solas: si no aparecen en el chat, pégalas.
3. Claude responde con un bloque de texto (JSON). Mantén pulsada la respuesta y cópiala.
4. Vuelve a MyFitString → **📋 Pegar de Claude** → **Pegar del portapapeles** → **Rellenar comida**. Revisa los gramos y guarda. La comida se guarda con la miniatura de la foto.

Truco: en Claude, crea un proyecto llamado «MyFitString» y pega como instrucciones el texto de **Ajustes → Copiar instrucciones para Claude**. Así, dentro de ese proyecto, solo tienes que mandar la foto.

También vale **✍️ Describir** sin clave: copia la descripción con las instrucciones y abre Claude.

## Cálculo de calorías con foto con clave (API de Claude, automático)

La app no tiene servidor, así que llama a la API de Claude directamente desde el móvil con **tu propia clave**:

1. Entra en **https://platform.claude.com**, crea una cuenta y añade algo de saldo (Billing). Con 5 $ hay para cientos de fotos.
2. En **API Keys** crea una clave (empieza por `sk-ant-…`).
3. En MyFitString: **Ajustes → Nutrición · cálculo con foto**, pega la clave y pulsa **Comprobar clave**.
4. Elige el modelo: Opus 5.5 (más precisa, unos 3 céntimos por foto), Sonnet 5.5 o Haiku 5.5 (la más barata).

Notas:
- La clave se guarda solo en ese navegador y **no** se incluye en la copia de seguridad (hay que ponerla en cada dispositivo). Cualquiera con acceso a tu móvil desbloqueado podría verla; si la pierdes, bórrala en platform.claude.com y crea otra.
- Las fotos se reducen a 1024 px antes de enviarse. Se guarda solo una miniatura pequeña de cada plato, y las miniaturas de más de 60 días se borran para no llenar el almacenamiento.
- Es una estimación: el aceite, las salsas y el tamaño de las raciones son lo que más falla. Revisa los gramos antes de guardar.
