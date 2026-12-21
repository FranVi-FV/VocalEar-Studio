VocalEar Studio · FV — Versión continuada
==========================================
Extensión del canal FV | Canto coral, formación y adoración.
«Voces que se unen, adoración que transforma.»

QUÉ HACE HOY
- Mi voz: perfil vocal adaptativo (Fase 1). Elige uno de seis registros
  (soprano, mezzosoprano, contralto, tenor, barítono, bajo) o detecta tu rango
  real cantando tu nota grave cómoda y tu nota aguda cómoda con el micrófono.
  El perfil se guarda en el dispositivo y adapta afinador (nota central),
  ejercicio guiado, escalas (tónica que cabe en tu tesitura), intervalos,
  melodías, progresiones y escuchar-y-cantar a tu zona cómoda, sin impedir
  explorar fuera. Cada módulo indica «Adaptado a tu registro».
- Análisis de interpretación en Mi progreso: precisión de afinación
  (desviación media en cents), estabilidad (variación y tiempo en zona verde),
  reconocimiento de notas (oído, teoría y acordes), evolución por día en
  gráfica SVG propia, racha y recomendación automática de FranVi sobre qué
  trabajar (zona grave/aguda, estabilidad, reconocimiento o precisión) con
  enlace al ejercicio sugerido. Datos locales, sin borrar progreso previo.
- Inicio con ruta de aprendizaje real (según tu práctica), racha de días y reto del día que rota.
- Práctica / afinador en vivo con micrófono real:
  · Nota objetivo seleccionable (Do3–Sol5) con botones anterior/siguiente y registro vocal (grave/medio/agudo).
  · Referencia sonora tipo piano de la nota objetivo.
  · Detección de tono por autocorrelación, nota detectada en español, Hz, desviación en cents
    con aguja visual (−50 a +50 cents) y barra de estabilidad: mantener la nota afinada
    (±25 cents) durante 3 segundos completa el ejercicio.
  · Ejercicio guiado: la app elige una nota de tu registro, la escuchas y debes afinarla;
    lleva aciertos/total.
- Teoría musical: módulo completo por niveles (18 lecciones, 75 preguntas).
  · Nivel 1 Fundamentos: sonido y notas, pentagrama y clave de sol, figuras y
    silencios, respiración y emisión.
  · Nivel 2 Lectura y ritmo: clave de fa y líneas adicionales, compases,
    pulso/subdivisión/síncopa, lectura y solfeo.
  · Nivel 3 Escalas e intervalos: tonos y semitonos, escala mayor, menores y
    pentatónicas, intervalos.
  · Nivel 4 Acordes y armonía básica: armaduras y tonalidades, tríadas,
    cuatriadas y funciones (I-IV-V), armonía coral y segunda voz.
  Cada lección: explicación breve, ejemplo en pentagrama SVG (clave de sol
  completa, notas en su línea/espacio real), ejemplo auditivo con piano
  sintetizado en afinación exacta y ejercicio corto de 4 preguntas con
  retroalimentación inmediata (opción múltiple, identificar nota en el
  pentagrama, escuchar y elegir). Se puede leer todo en cualquier orden.
  Cada nivel cierra con una evaluación de 10 preguntas mezcladas (se
  desbloquea al completar las lecciones del nivel; se aprueba con 70 %).
- Entrenamiento auditivo (Módulo B): sesiones cortas de 10 preguntas en tres
  niveles (básico, intermedio, avanzado), mezcladas o enfocadas en un solo
  ejercicio, con puntaje, racha y retroalimentación inmediata con explicación.
  · ¿Iguales o diferentes? y ¿Cuál suena más alta? (distancias que se acortan
    al subir de nivel).
  · Identifica la nota: con referencia Do4 (básico) o La4 (intermedio), sin
    referencia en avanzado.
  · Identifica el intervalo: segunda a octava con nombres en español;
    ascendente en básico, también descendente desde intermedio.
  · ¿Qué escala suena?: mayor/menor, pentatónica mayor en intermedio y
    pentatónica menor en avanzado.
  · Memoria melódica: secuencias de 3/4/5 notas para reproducir en un piano
    virtual con notas etiquetadas en español (deshacer/borrar).
  · Progresiones armónicas (intermedio y avanzado): I-IV-V, I-vi-IV-V y
    variantes en tonalidades mayores.
  · Escuchar y cantar: suena una nota de tu registro y la cantas con el
    micrófono (detector del afinador, ±35 cents durante ~1,5 s); se puede
    saltar sin que cuente como error ni rompa la racha.
  · La identificación de acordes enlaza al reto «¿Qué acorde suena?» del
    Laboratorio de acordes (no está duplicada).
  El progreso auditivo (sesiones, aciertos por tipo de ejercicio, mejor racha,
  mejor puntaje por nivel) se guarda en localStorage y alimenta la habilidad
  «Entrenamiento auditivo» de Mi progreso y la ruta de aprendizaje del inicio.
- Escalas vocales con audio real: mayor, menor natural, pentatónicas; tónica según registro;
  reproducción subida+bajada con teclas iluminadas y modo «cantarla nota a nota» que avanza
  cuando afinas cada nota con el micrófono.
- Laboratorio de acordes con audio real: tríadas y cuatriadas (mayor, menor, maj7,
  dominante 7, menor 7, disminuida), arpegio, acorde completo y reto de oído
  «¿Qué acorde suena?» con puntaje.
- Mi progreso real guardado en el dispositivo (localStorage): notas logradas, mejor
  desviación, racha, habilidades y botón para reiniciar. El avance de teoría
  (lecciones completadas con su mejor puntaje, niveles aprobados y respuestas
  correctas) alimenta la habilidad «Teoría musical» y la ruta de aprendizaje
  del inicio. Sin cuentas ni servidor.
- Zona docente: biblioteca de ejercicios y reproductor de audio local (el archivo no se
  sube a ningún servidor).
- PWA instalable: manifest con logo FV y service worker con caché offline y
  actualización automática (red primero para el HTML).

IDENTIDAD FV
Azul noche, dorado y blanco; logo circular FV en encabezado, pie e icono de la app;
eslogan y referencia a FV | Canto coral, formación y adoración.

ARCHIVOS
- index.html: aplicación completa (HTML + CSS + JS en un solo archivo).
- manifest.json: metadatos de instalación PWA.
- sw.js: service worker (caché offline; sube la versión CACHE al publicar cambios).
- logo-fv.svg: logo circular FV (SVG, se publica como texto).
- logo-fv.jpg: logo circular FV original (respaldo local).
- original-index.html: copia de la versión anterior más avanzada, como respaldo.

PUBLICACIÓN
Nueva casa de la app desde el 2026-12-20: cuenta GitHub FranVi-FV (correo
francisvieramaonline@gmail.com), repositorio VocalEar-Studio:
https://franvi-fv.github.io/VocalEar-Studio/
(archivos: index.html, manifest.json, sw.js, logo-fv.svg y este README). La
publicación anterior en academusciudadaguilas.github.io quedó descontinuada por
decisión de FRANCIS; no se publican más versiones allí. El micrófono requiere
HTTPS, que GitHub Pages ya ofrece. Usar auriculares al practicar para que la
referencia no entre por el micrófono.

FRANVI MINI (coach)
Personaje caricatura en SVG propio dentro de index.html, esquina inferior con burbuja
de diálogo: saluda, anima al empezar, celebra aciertos y rachas, anima al fallar y da
tips musicales (tocándola o en la pantalla de inicio). Se puede ocultar con la × y
volver a mostrar; la preferencia se guarda en el dispositivo. Respeta
prefers-reduced-motion.

HUECOS CONOCIDOS / IDEAS PARA SEGUIR (a decisión de FRANCIS)
- Cuentas de usuario, sincronización entre dispositivos y base de datos (requiere servidor).
- Zona docente real: autenticación, subir ejercicios, asignar tareas y ver progreso de alumnos.
- Reproducción de archivos MIDI en la zona docente.
- Más ejercicios: intervalos cantados, segundas voces sobre una melodía, ritmo y lectura
  (módulo E), práctica vocal por seis rangos y entrenamiento coral SATB (módulo F).
- Grabación de la propia voz para escucharse y comparar.
- Rutinas de vocalización guiadas por tiempo (calentamiento paso a paso con metrónomo).
- Estadísticas por nota (qué notas cuestan más) e historial por fecha.
- Modo coro SATB: practicar tu cuerda mientras suenan las demás.

CONTACTO OFICIAL
Correo oficial de VocalEar Studio FV: francisvieramaonline@gmail.com
(visible en el pie de página de la app, con enlace mailto).

CORRECCIONES 2026-12-20 (tras prueba de FRANCIS)
1. Logotipo oficial FV real (cantante dorada con micrófono) en encabezado,
   favicon e icono PWA (logo-fv.svg) y logo completo con texto en el pie
   (logo-fv-completo.svg). Son SVG con la imagen optimizada incrustada,
   porque el push por conector solo admite texto UTF-8.
2. Mini FranVi con aspecto 3D animado: gradientes, sombras, brillos,
   parpadeo, balanceo de cabeza, gesto con el brazo/micrófono y boca que
   se mueve al hablar.
3. Teoría con desbloqueo progresivo: lecciones en orden dentro del nivel y
   cada nivel se abre al aprobar la evaluación del anterior (70 %). El
   progreso previo se conserva.
4. Corregido minimizar/mostrar a FranVi (el display:flex pisaba el atributo
   hidden) y gesticulación durante las lecciones (al abrir, responder y
   avanzar de pregunta).
5. Ejemplos auditivos con pentagrama: la nota que suena se ilumina en
   dorado, sincronizada (lecciones y preguntas con pentagrama).
6. Volumen de la nota de referencia del afinador mucho más alto: salida
   maestra con ganancia 1.7 + compresor anti-distorsión; referencia y
   ejercicio guiado a vol 0.5 (antes 0.25).
7. Ejercicio guiado con criterio explícito en pantalla: nota objetivo,
   tolerancia ±25 cents, mantener 3 s, barra de estabilidad propia y
   estado en vivo (desviación, dentro/fuera de zona, tiempo acumulado).
Caché del service worker: vocalear-fv-v7.
Mini FranVi definitiva (elección de FRANCIS): personaje cómic 3D de pie
(chaqueta negra, blusa verde esmeralda, libro azul con clave de sol dorada,
mano extendida), recortado con fondo transparente y optimizado a 480 px de
alto en franvi-mini.svg (WebP incrustado, ~31 KB). Animaciones CSS:
flotación, saltito y destellos al celebrar, asentimiento al animar,
balanceo al pensar/dar tips y rebote al hablar. Caché SW vocalear-fv-v8.

CORRECCIONES RONDA 2 (2026-12-20 noche)
1. Pentagrama sonoro en todas las lecciones y evaluaciones: al abrir una
   lección el ejemplo suena nota por nota iluminándose; tocar cualquier
   nota la suena en afinación exacta y la ilumina. En preguntas de
   identificación (pentagrama sin audio de apoyo) el sonido queda
   bloqueado hasta responder, para no regalar la respuesta; al responder
   se desbloquea y suena la secuencia. En preguntas con audio de apoyo
   las notas se pueden tocar libremente.
2. Mini FranVi con 12 expresiones reales de la lámina cómic de FRANCIS
   (presenta, idea, escucha con audífonos, pulgar arriba, celebra,
   recuerda, escucha con la mano en la oreja, piensa, error, estrella,
   ánimo «sigue adelante» y saluda), recortadas con fondo transparente
   (franvi-*.svg, WebP 300 px incrustado) y cambio de pose según
   contexto, con animaciones CSS y minimizar corregido.
3. Laboratorio de acordes: etiqueta principal por cualidad (p. ej.
   «Re menor», «Do aumentado», «Si disminuido»), notas sin octava como
   detalle secundario, tríada aumentada añadida y reto con indicador de
   aciertos/intentos/precisión/racha/mejor racha, intentos ilimitados.
4. Tipografía móvil más grande en teoría, respuestas, tips/consejos y
   textos de lectura.
5. Cantar la escala nota a nota permanece en Escalas, con afinación
   integrada (nota objetivo, referencia, tu voz en cents, medidor,
   pasos de la escala y criterio ±25 cents durante 1,2 s por nota).
Caché del service worker: vocalear-fv-v9.

Correcciones del módulo teórico (2026-12-21):
- Figuras y silencios con representación gráfica tocable (duración audible/contada) y explicación del compás (barras, cifra indicadora, 2/4, 3/4, 4/4 y 6/8 dibujados) antes de evaluarlo.
- El ejemplo de la lección ya no suena al entrar: solo con «Escuchar el ejemplo» o tocando una nota.
- «Tu voz: respiración y emisión» sin pentagrama: torso con diafragma (fotogramas del video de FRANCIS) y ejercicio guiado «Practica ahora» (toma aire 4, retenlo 4, suelta con la «s» 8); resonadores explicados y evaluados; fuera la pregunta del La4 de ese tema.
- Redacción de preguntas coherente con el audio (serie de líneas, cadencia arpegiada, pentagrama visible donde se menciona).
- Clave de fa con pentagrama real: líneas Sol-Si-Re-Fa-La, espacios La-Do-Mi-Sol y Do central en ambas claves.
- Auditoría de las 16 lecciones: gráfico para cada concepto visual (espacios, ligadura/síncopa, piano de semitonos, patrón mayor, pentatónica, terceras, orden de armaduras, cuatro tríadas, funciones I-IV-V-I y zonas SATB).

Correcciones de teoría, segunda revisión de FRANCIS (2026-12-21):
- Nivel 1: espacios en clave de sol con botón «Escucha el ejemplo» y notas
  tocables iluminadas; silencio de redonda cuelga de la 4.ª línea y el de
  blanca se sienta sobre la 3.ª línea, señalado en tarjetas y texto.
- Compás sin saturar figuras/silencios: mención esencial con un ejemplo
  4/4 en Nivel 1 y desarrollo a profundidad en Nivel 2 (2/4, 3/4, 4/4 y
  6/8, cada uno con cifra indicadora al inicio, acento audible y gráfico
  sincronizado).
- Respiración: torso animado propio azul noche/dorado (pulmones que se
  expanden, costillas que se abren, diafragma que baja/se aplana y vuelve
  lentamente), tamaño mayor, sincronizado 4-4-8 sin cambios bruscos.
- Resonadores en lección propia del Nivel 1 (18 lecciones, 75 preguntas en
  total): mapa de ubicación en el cuerpo y ejercicio «mmm» en alturas
  grave/media/aguda adaptadas al perfil vocal, con zona iluminada.
- Nivel 2: espacios en clave de fa con audio; ligadura en su tema con
  tipos (prolongación en el compás, cruzando la barra, fraseo y
  portamento/glissando) y síncopa en tema aparte (corchea-negra-corchea,
  ligada cruzando la mitad, anticipación), ejemplos auditivos variados con
  cifra indicadora y pies de imagen sin sobreposición. Fuera el ejemplo
  Mi-Mi-Sol-Sol. La última pregunta de la evaluación del Nivel 2 es
  siempre de ligaduras o síncopas.
- Solfeo: tip «¿Sabías que?» que distingue audiación de audición.
- Botón «Siguiente» junto a «Ver niveles» al terminar lección/evaluación y
  en la lección, respetando el desbloqueo progresivo.
Caché del service worker: vocalear-fv-v12.

Auditoría proactiva de teoría, niveles 3 y 4 (2026-12-21, SIN publicar;
espera el sí de FRANCIS):
- Nivel 3: piano tocable tecla por tecla (blancas y negras con nombre,
  Mi-Fa y Si-Do resaltados completos) y alteraciones en pentagrama
  (Fa-Fa♯-Sol, Si-Si♭-La con Si♭ en su línea); grados con nombre
  (tónica, subdominante, dominante, sensible) tocables y escala de Sol
  mayor con su Fa♯; menor armónica, melódica (sube alterada, baja
  natural) y pentatónicas mayor y menor, cada una con «Escucha el
  ejemplo»; intervalos completos (segunda, terceras, cuarta, quinta,
  sexta, séptima, octava; justos vs mayores/menores; melódico vs
  armónico) con audio arpegiado y junto.
- Nivel 4: armadura dibujada tras la clave (Sol mayor 1♯, Re mayor 2♯,
  Fa mayor 1♭) sin repetir la alteración junto a la nota; orden de
  sostenidos/bemoles tocable con nota enarmónica (Mi♯=Fa, Si♯=Do);
  relativa menor como sexto grado; tríadas con botón de acorde junto e
  inversión; cuatriadas Do maj7 / Do7 / Do menor 7 con bemoles en su
  línea y progresión I-IV-V-I arpegiada audible; segunda voz Mi bajo
  melodía Sol audible arpegiada y junta.
- Última pregunta de evaluación: nivel 3 siempre de intervalos, nivel 4
  siempre de armonía coral (como ligaduras/síncopas en el nivel 2).
- Etiquetas de notas graves sin sobreposición (altura del pentagrama
  según la nota más grave). 18 lecciones, 75 preguntas, progreso y
  desbloqueo intactos.
Caché del service worker: vocalear-fv-v13 (local, pendiente de publicar).

Correcciones Nivel 3 de FRANCIS + auditoría niveles 3-4 (2026-12-21,
publicadas juntas):
- Semitonos: Mi, Fa, Si y Do resaltados en dorado en el piano (ambos
  pares completos).
- Patrón de la escala mayor como la imagen de FRANCIS: pentagrama en
  clave de sol con cifra 4/4, negras ascendentes, nombre bajo cada nota
  y T/T/st/T/T/T/st entre nota y nota, barra final, notas tocables
  iluminadas y «Escucha el ejemplo». Ejemplo visual y auditivo de Sol
  mayor con Fa♯ en la armadura y el mismo patrón señalado.
- «Los grados de la escala» como tema aparte del Nivel 3: grados 1-8,
  nombres y funciones (tónica, supertónica, mediante, subdominante,
  dominante, submediante, sensible), pentagrama y tabla.
- Menor melódica: explicado que al bajar, baja natural, sin
  alteraciones; ejemplos visuales y auditivos de todas las menores
  (natural, armónica, melódica subida y bajada) y pentatónicas mayor
  de Do y menor de La con botón de ejemplo y notas tocables.
- Intervalos: tabla gráfica de distancias por grado (mayores, menores
  y justos, semitonos), ejemplo auditivo de todos los intervalos del
  tema (segundas a octava, melódicos y armónicos), e intervalos
  descendentes explicados con ejemplos (misma medida, otra dirección;
  inversión quinta/cuarta). Corregido: Sol a Do bajando es quinta justa
  descendente (7 semitonos), no cuarta.
- Módulo: 19 lecciones, 81 preguntas; progreso previo conservado,
  botón Siguiente funcionando, sin autoplay.
Caché del service worker: vocalear-fv-v14.

Correcciones de teoría niveles 1-4 de FRANCIS (2026-12-21):
- Nivel 1: respiración con cuenta regresiva de 3 segundos en pantalla
  al pulsar «Practica ahora» y metrónomo (tic por segundo, acento al
  cambiar de fase) al tomar aire, retener y exhalar con la «s».
- Nivel 2: clave de fa con la gráfica de líneas (Sol Si Re Fa La)
  justo encima de la de espacios (La Do Mi Sol), en continuidad;
  síncopa en anticipación corregida para no montarse sobre la barra
  de compás.
- Nivel 3: escala mayor sin el ejemplo repetido de Do mayor (solo el
  primer Do mayor y Sol mayor); grados con comparaciones de función
  en acordes I-V, IV-V, ii-V, vii°-I y V-I; menor natural un solo
  ejemplo; «Intervalos descendentes e inversión» como tema aparte
  (descendentes, inversión, regla números suman 9 / semitonos 12).
- Nivel 4: tabla completa de tonalidades (mayor, relativa menor y
  alteraciones, sostenidos y bemoles) y ejemplos Sol mayor ascendente
  completo primero, luego Re mayor y Fa mayor; tríada de Do mayor en
  segunda inversión (Sol-Do-Mi, quinta en el bajo) además de estado
  fundamental y primera inversión; cadencia I-IV-V-I también en
  acordes completos además de arpegiada; armonía coral explicando que
  la melodía no siempre la lleva la soprano y ejemplo SATB con
  melodía Sol en Do mayor (bajo Do, tenor Mi, contralto Do, soprano
  Sol) en dos pentagramas, acorde completo y voz por voz.
- Módulo: 20 lecciones, 85 preguntas; progreso previo conservado,
  botón Siguiente, sin autoplay.
Caché del service worker: vocalear-fv-v15.

Mini FranVi viva (2026-12-21): spritesheets de 4 frames por expresión (material de FRANCIS), parpadeo natural irregular, boca sincronizada al hablar y al cantar con las notas de referencia, saludo con el brazo, celebración al completar ejercicios, pose de señalar en lecciones/pentagrama y respuesta al toque. Respeta prefers-reduced-motion y pausa al minimizar/ocultar la pestaña.

Corrección Mini FranVi animada (2026-12-21): proporción exacta 4:5 sin deformación, assets limpios sin restos blancos entre piernas ni halo de fondo, sin overlays de párpados/boca, animación por crossfade entre frames con respiración corporal. Caché v17.

Corrección titileo Mini FranVi y piano de memoria melódica (2026-12-21): el fundido entre frames ya no deja ambas capas semitransparentes (se veía el fondo a través de la silueta y titilaba); la capa inferior permanece opaca y el frame nuevo entra encima, sin reasignar la imagen si la pose no cambia. El teclado de memoria melódica es ahora un piano real que cabe en el móvil: blancas en fila a todo el ancho y negras encima entre blancas, sin desbordamiento horizontal; igual ajuste anti-desborde en teclados de escalas/acordes y piano de teoría. Caché v18.


ACTUALIZACIÓN 2026-12-21 — Tips, Mi voz y zona docente
- Tip de líneas del pentagrama precisado: en clave de sol MI-SOL-SI-RE-FA;
  en clave de fa SOL-SI-RE-FA-LA. Mini FranVi rota 10 tips.
- Mi voz: botones «Volver a grabar nota grave» y «Volver a grabar nota
  aguda» para regrabar solo un extremo conservando el otro, más «Repetir
  detección completa». Al regrabar se actualizan rango, registro estimado
  y adaptación sin borrar el progreso; si la nota no encaja, el perfil
  anterior queda intacto.
- Zona docente, primera versión útil: biblioteca de repertorio cristiano
  con CRUD de canciones (título, tonalidad, notas, canción original, pista
  instrumental y armonía vocal). Los audios se guardan como Blob en
  IndexedDB de este navegador/dispositivo, sin subir a ningún servidor;
  el espacio depende del teléfono y borrar los datos del sitio borra la
  biblioteca. Compartir entre dispositivos requerirá backend/cuentas.
- Práctica por voz: melodía, segunda voz, soprano, contralto, tenor o
  bajo, cantando sobre la pista con micrófono. FranVi analiza precisión
  frente a notas temperadas, estabilidad y rango cantado frente al perfil
  Mi voz, recomienda en qué trabajar y registra el resultado en Mi
  progreso. Sin partitura no verifica la nota escrita de cada frase.
- Caché del service worker: vocalear-fv-v19.

Calentamiento guiado por registro (2026-12-21)
- Nueva sección «Calentamiento» en Inicio, guiada por Mini FranVi.
- Rutina exprés (unos 3 min) y completa (8–10 min): respiración con metrónomo y cuenta regresiva de 3 s, resonancia con «mmm», sirena suave, escala de 5 notas, arpegios, vocales unificadas y frase corta de alabanza.
- Todas las notas dentro de la zona cómoda de «Mi voz» (o rango medio seguro sin perfil), transponiendo poco a poco sin tocar extremos. Referencia audible, detección en vivo nota a nota (±35 cents, 0,9 s), avance automático y opción de saltar nota o ejercicio.
- Seguridad vocal visible: volumen moderado, parar si duele.
- Registro en Mi progreso: sesiones, racha de calentamiento, precisión/estabilidad y recomendación de FranVi si lleva 3+ días sin calentar.

PRÁCTICAS GUIADAS (2026-12-21)
Nueva sección en Inicio: independencia vocal contra acorde SATB, solfeo cantado por niveles, metrónomo y entradas en anacrusa, afinación dentro del acorde (justa vs temperada) y fraseo/dicción. En Zona docente, el repertorio se estudia por secciones: marcadores, loop A-B, velocidad conservando tono, conteo de entrada y mezclador solo/mute de audios. Todo adaptado a Mi voz y registrado en Mi progreso.
