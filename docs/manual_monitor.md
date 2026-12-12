# Manual del Monitor — Panel de Gestión Técnica (`/admin`)

Guía práctica para administrar el catálogo de categorías y artículos, atender el buzón de consultas de alumnos y configurar el botón de WhatsApp y las notificaciones por correo electrónico.

---

## 1. Acceso y Salida del Panel

1. **Iniciar sesión (`/admin/login`):**
   * Introduce tu **Correo Electrónico** y tu **Contraseña** de acceso.
   * Pulsa **Iniciar Sesión**. Si las credenciales son correctas, entrarás directamente al panel principal.
2. **Barra superior del panel:**
   * **Ver Web Pública:** Abre la portada del portal en una pestaña nueva para comprobar cómo ven los visitantes cualquier cambio.
   * **Tu correo:** Muestra la cuenta con la que estás conectado.
   * **Salir:** Cierra tu sesión de forma segura. Conviene usarlo si accedes desde un ordenador compartido.
3. **Menú de secciones:**
   * **Inicio** (`/admin`)
   * **Categorías** (`/admin/categorias`)
   * **Artículos** (`/admin/articulos`)
   * **Buzón de Consultas** (`/admin/mensajes`)
   * **Configuración Web** (`/admin/configuracion`)
   * **Manual del Monitor:** Botón dorado en la barra de navegación y en el pie del panel para abrir esta guía sin salir de tu pantalla actual.

> **Nota sobre las ventanas emergentes:** Por seguridad para evitar pérdidas accidentales de datos mientras escribes, las ventanas de creación, edición, lectura o confirmación de borrado **no** se cierran al hacer clic fuera ni al pulsar la tecla `Escape`. Para cerrarlas sin guardar, pulsa siempre **Cancelar**, **Cerrar** o el botón **×**.

---

## 2. Inicio — Resumen del Portal (`/admin`)

La pantalla de **Inicio** ofrece una vista rápida del estado del portal:

* **Accesos rápidos:** Botones directos para crear un **Nuevo Artículo** o abrir **Ver Buzón** con el número de consultas sin leer.
* **Tarjetas de métricas:**
  * **Categorías Activas**
  * **Artículos en Supabase**
  * **Consultas Sin Leer** (se resalta en rojo cuando hay mensajes pendientes)
  * **Mensajes Respondidos**
* **Actividad reciente:** Listados con las últimas consultas recibidas y los últimos artículos registrados, con enlace directo a su gestión.

---

## 3. Gestión de Categorías (`/admin/categorias`)

Las categorías organizan los capítulos del archivo técnico en la web pública.

* **Ordenar y navegar:** Puedes ordenar la tabla haciendo clic en las columnas (*Orden*, *Título* o *Slug*). Si hay más de 10 categorías, usa los controles de paginación inferiores.
* **Crear una categoría:** Pulsa **Nueva Categoría** y rellena:
  * **Título:** Nombre visible del capítulo. Al escribirlo en una categoría nueva, el **Slug** (dirección web amigable) se genera automáticamente.
  * **Slug:** Identificador en la URL (`/categoria/...`). Puedes ajustarlo manualmente si lo necesitas.
  * **Subtítulo:** Frase breve descriptiva.
  * **Icono:** Selecciona uno de los iconos predefinidos (*target*, *history_edu*, *tune*, *fitness_center*, *emoji_events*, *library_books*, *psychology*, *forest*) o escribe el nombre de un icono compatible.
  * **Orden:** Número que determina la posición en que aparece la categoría.
  * **Descripción:** Texto explicativo del capítulo.
  * Pulsa **Guardar** para publicar los cambios al instante en la web pública.
* **Editar o eliminar:** En cada fila dispones de los botones para editar sus datos o eliminar la categoría (previa confirmación en ventana modal).

---

## 4. Gestión de Artículos (`/admin/articulos`)

Desde aquí publicas, actualizas y organizas las monografías y documentos técnicos.

* **Buscar y filtrar:**
  * Cuadro de búsqueda por título, subtítulo o resumen.
  * Filtro por **Categoría**.
  * Filtro por estado **Destacado** (todos, solo destacados o no destacados).
  * Ordenación por columnas (*Nº de Tema*, *Orden*, *Título*, *Categoría*, *Destacado*) y paginación de 10 artículos por página.
* **Crear o editar un artículo:** Pulsa **Nuevo Artículo** (o el botón de edición en la fila deseada) y completa los campos:
  * **Título del Artículo** y **Categoría** a la que pertenece.
  * **Subtítulo o Frase Clave:** Resumen corto que aparece en tarjetas y listados.
  * **Resumen / Contenido Técnico:** Explicación detallada del procedimiento o contenido del artículo.
  * **Nº de Tema** *(obligatorio y único)*: Número entero mayor o igual que `0` que define el orden correlativo en la pestaña *«Todos los Artículos»* (por ejemplo, `0` para la Introducción, `1`, `2`, etc.).
  * **Autor** y **Orden dentro de Categoría**.
  * **Enlace a Google Drive o Documento** *(opcional)*: Pega el enlace de Google Drive para que el lector pueda verlo en el visor integrado y descargarlo en PDF. Si se deja vacío, la web mostrará la ficha editorial con el texto completo en línea.
  * **Marcar como Artículo Destacado:** Marca esta casilla si quieres resaltar el artículo como monografía destacada en la portada.
  * Pulsa **Guardar**. La web pública se actualiza automáticamente sin necesidad de pasos adicionales.
* **Eliminar un artículo:** Pulsa el botón de borrado en la fila correspondiente y confirma en la ventana emergente.

---

## 5. Buzón de Consultas (`/admin/mensajes`)

Aquí llegan todas las solicitudes enviadas desde el formulario público **Contacto / Asesoría**. Los datos personales de los alumnos son privados y solo tú puedes verlos tras iniciar sesión.

* **Ordenar la lista:** Haz clic en los encabezados (*Fecha*, *Nombre* o *Estado*) para ordenar de más reciente a más antiguo o filtrar por pendientes.
* **Leer una consulta:** Haz clic sobre el mensaje para abrir su ficha completa. Al abrir un mensaje nuevo, se marca automáticamente como **Leído**.
* **Responder en un clic:** Dentro de la ficha del mensaje tienes botones directos:
  * **Responder por WhatsApp:** Si el alumno indicó teléfono, abre una conversación de WhatsApp con un mensaje inicial preparado que incluye su nombre y el motivo de consulta.
  * **Responder por Email:** Abre tu programa de correo con la dirección del alumno y el asunto ya rellenos.
* **Control de seguimiento:**
  * Puedes alternar manualmente el estado de **Leído / No leído** y **Respondido / Pendiente** para llevar el control de las consultas ya atendidas.
  * Puedes **Eliminar** los mensajes antiguos o ya cerrados cuando no los necesites.

---

## 6. Configuración Web (`/admin/configuracion`)

Permite actualizar en tiempo real la introducción de portada, el botón de WhatsApp y el correo receptor sin tocar código:

### Bloque 1 · Texto de Introducción en Portada
1. **Mostrar en portada:** Activa o desactiva la visibilidad del bloque de introducción antes del catálogo de artículos.
2. **Título de introducción** *(opcional)*: Encabezado principal de la sección introductoria.
3. **Texto de introducción:** Cuerpo editorial de bienvenida. Cada salto de línea crea un párrafo independiente en la portada.
4. Pulsa **Guardar Introducción** para aplicar los cambios al instante.

### Bloque 2 · WhatsApp y Notificaciones por Correo
1. **Número de WhatsApp Oficial:** Escribe el número con prefijo internacional, sin espacios ni el símbolo `+` (por ejemplo, `34600000000` para España). Si introduces un número español de 9 cifras empezando por `6`, `7`, `8` o `9`, el sistema antepone `34` automáticamente en el enlace.
2. **Texto del Globo Emergente Flotante:** Frase corta que acompaña al botón flotante de WhatsApp (al final se añade automáticamente **¡Escríbeme!**).
3. **Mensaje de Bienvenida al abrir WhatsApp:** Texto preescrito que verá el alumno cuando pulse el botón para iniciar la conversación contigo.
4. **Correo de Recepción de Consultas y Avisos:** Dirección donde recibirás copias o avisos por correo electrónico cuando alguien envíe el formulario web (si el servicio de correo está activado en el servidor).
5. **Previsualización y prueba:**
   * En la parte inferior verás una vista previa en vivo de cómo queda el globo emergente junto al botón.
   * Arriba a la derecha tienes el botón **Probar Chat Actual** para abrir el enlace real de WhatsApp y comprobar que funciona correctamente.
6. Pulsa **Guardar Configuración** para aplicar los cambios en toda la web pública.

---

## 7. Solución Rápida de Dudas Frecuentes

* **El sistema no me deja guardar un artículo porque el Nº de Tema ya existe:**
  Cada artículo debe tener un **Nº de Tema** único (desde `0` en adelante). Comprueba qué número está libre en la columna *Nº de Tema* de la tabla de artículos antes de guardar.
* **He guardado un artículo o un cambio de WhatsApp, ¿tengo que hacer algo más para que salga en la web?**
  No. Al pulsar **Guardar**, el sistema refresca automáticamente la memoria caché de la web pública. Si tenías la portada abierta en otra pestaña, basta con recargarla.
* **El visor de Google Drive no muestra un documento:**
  Comprueba que el archivo en Google Drive tenga permisos de lectura para *"Cualquier persona con el enlace"* y que la URL empiece por `https://drive.google.com/...`.
* **No puedo cerrar una ventana emergente haciendo clic fuera:**
  Es el comportamiento previsto para evitar que pierdas texto escrito por accidente. Usa siempre los botones **Cancelar**, **Cerrar** o **×**.
