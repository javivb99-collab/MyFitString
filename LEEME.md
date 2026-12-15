# MyFitString · versión 0.2

App web para registrar entrenos, rutinas y peso corporal. HTML, CSS y JavaScript sin dependencias ni compilación. Los datos se guardan en el navegador (localStorage).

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
js/data.js          Músculos, tipos de registro, biblioteca de ejercicios y rutinas iniciales
js/illustrations.js Animaciones de cada movimiento y mapa muscular (SVG)
js/store.js         Guardado en localStorage y consultas de historial / 1RM
js/charts.js        Gráfica de línea con tooltip
js/app.js           Pantallas, rutas (#/...) y entreno en directo
```

## Qué incluye

- **Rutinas**: tus Días A, B y C y las dos semanas de resistencia ya cargadas. Crear, editar, duplicar y borrar. Contrastes/superseries enlazados.
- **Entreno en directo**: cronómetro, columna "Anterior" con lo que hiciste la última vez, autorrelleno al marcar ✓, temporizador de descanso con aviso, 80% de tu 1RM estimado, récords personales al terminar. Si recargas la página, el entreno sigue ahí.
- **Ejercicios**: biblioteca con buscador y filtro por músculo, animación del movimiento, mapa muscular, pasos y consejos, y tu progreso (gráfica de 1RM estimado). Puedes crear ejercicios propios.
- **Historial**: calendario de constancia y detalle de cada sesión.
- **Peso**: registro diario, gráfica con rangos, cambios en 30 días y objetivo.
- **Ajustes**: copia de seguridad (exportar/importar JSON) y borrar datos.
