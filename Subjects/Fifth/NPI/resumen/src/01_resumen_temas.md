# Tema 1. Interacción Hombre-Máquina: fundamentos cognitivos y modelos formales

La Interacción Hombre-Máquina (IHM o HCI) modela el acoplamiento entre un sistema digital y una persona con límites perceptuales, cognitivos y biomecánicos.

## Computación cerrada frente a computación interactiva

Una computación es **algorítmica** cuando todas las entradas existen al inicio y el entorno no altera la ejecución. Es **interactiva** cuando cada entrada $i_{t+1}$ depende de la salida previa $o_t$ (Goldin, Smolka y Wegner, 2006). La máquina de interacción persistente guarda estado interno y procesa flujos $(i_t, o_t)$. Esto permite reaccionar en tiempo real, pero impide usar funciones síncronas bloqueantes y exige eventos y concurrencia temporal.

| Propiedad | Algorítmica (Turing) | Interactiva (NPI) |
| :--- | :--- | :--- |
| Datos | Completos en $t=0$ | Flujo continuo ($t \ge 0$) |
| Entorno | Pasivo | Coautor del estado |
| Corrección | Terminación y valor exacto | Respuesta oportuna y consistencia |
| Memoria | Se reinicia | Estado persistente |
| Ejemplos | Compilador, cálculo matricial | App con GPS, RV, asistente oral |

## Ciclo de acción-percepción y modelos conceptuales

Norman (2013) divide la interacción en siete etapas entre ejecución y evaluación. El **golfo de ejecución** mide el esfuerzo para saber qué acciones admite el sistema; se reduce con significantes, *affordances*, restricciones y mapeo natural. El **golfo de evaluación** mide el esfuerzo para percibir qué cambió tras actuar; se acorta con retroalimentación inmediata y proporcional.

El sistema debe proyectar un modelo conceptual claro que coincida con el modelo mental del usuario (Rogers et al., 2023). Copiar objetos físicos al aire limita la interacción: un teclado flotante sin resistencia causa pulsaciones erráticas y fatiga.

## Procesador Humano de Información (MHP)

Card et al. (1983) describen tres procesadores:

- Perceptual: $\tau_P \approx 100$ ms (50 a 200 ms); almacén visual $\delta_V \approx 200$ ms y eco auditivo $\delta_A \approx 1500$ ms.
- Cognitivo: $\tau_C \approx 70$ ms (25 a 170 ms); memoria de trabajo de $7 \pm 2$ fragmentos, cerca de 4 activos sin repaso (Cowan, 2001).
- Motor: $\tau_M \approx 70$ ms (30 a 100 ms).

Una respuesta menor de 100 ms parece inmediata; de 200 a 300 ms rompe la manipulación directa; sobre 1000 ms sin indicador de progreso se pierde el hilo. GOMS y KLM suman operadores ($K \approx 0.20$ s, $P \approx 1.10$ s, $M \approx 1.35$ s, $R$). Permiten comparar tareas sin prototipar, pero asumen ejecuciones sin errores.

## Leyes cuantitativas de la interacción

- **Ley de Fitts** (Fitts, 1954; Shannon por MacKenzie, 1992): $MT = a + b \cdot ID$, con $ID = \log_2(D/W + 1)$ bits, $TP = ID_e / MT$ y $W_e = 4.133\,\sigma_x$. En pantallas táctiles el dedo ocluye el blanco y pide áreas de 9 a 10 mm (48 dp) para error menor del 4\%. En aire libre falta apoyo y el rendimiento baja de 4-5 bits/s (ratón) a 1.5-2.5 bits/s.
- **Ley de Hick-Hyman** (Hick, 1952): $RT = a + b \log_2(n + 1)$, o entropía $H = -\sum_{i=1}^n p_i \log_2 p_i$ con probabilidades desiguales. Jerarquizar solo compensa si el ahorro de entropía supera el coste fijo $a$.
- **Ley de dirección** (Accot, 1997): $T = a + b \int_C ds/W(s)$; en túnel recto, $T = a + b(A/W)$. Al ser lineal, en aire y RV convienen menús radiales frente a submenús anidados.

## Usabilidad, diseño universal y accesibilidad inclusiva

La evaluación heurística combina las ocho reglas de oro de Shneiderman (2016), las diez heurísticas de Nielsen y los siete principios del Diseño Universal de Ronald Mace. Unir voz, alto contraste, vibración y gestos aéreos facilita el uso inclusivo para diversidad funcional y manos ocupadas.

## Errores frecuentes

- Programar sensores o micrófonos como llamadas bloqueantes sin estado persistente.
- Confundir el golfo de ejecución con el golfo de evaluación.
- Usar parámetros de Fitts de ratón en táctil o aire sin ampliar $W$.
- Tratar la Ley de dirección como logarítmica en menús desplegables estrechos.

# Tema 2. Paradigmas de interacción y dispositivos sensoriales

Un paradigma fija quién lleva la iniciativa, qué capacidades humanas se activan y cuánta atención exige la máquina (Rogers et al., 2023).

## Evolución histórica de los paradigmas

1. Procesamiento por lotes (años 50 y 60): tarjetas perforadas y espera diferida.
2. Línea de comandos (años 60 y 70): eficiente para expertos, pero exige recuerdo.
3. Escritorio y WIMP (años 70 a 90): Xerox PARC; manipulación directa y reconocimiento (Shneiderman, 2016).
4. Computación ubicua (Weiser, 1991): dispositivos integrados sensibles al contexto.
5. Interfaces naturales y multimodales (siglo XXI): aprovechan señalar, hablar o mirar (Wigdor y Wixon, 2011).

## Taxonomías de estilos y tipos de interacción

Dix et al. (2004) definen siete estilos:

| Estilo | Mecanismo | Ventaja | Limitación |
| :--- | :--- | :--- | :--- |
| CLI | Órdenes textuales | Expresividad y automatización | Alta memoria; sintaxis frágil |
| Menús | Listas jerárquicas | Reconocimiento y menos errores | Lento en profundidad |
| Lenguaje natural | Texto o habla | Curva inicial mínima | Ambigüedad y fallos ASR |
| Pregunta/respuesta | Diálogo guiado | Útil en trámites acotados | Rígido |
| Formularios | Campos y rejillas | Alta densidad de datos | Incómodo en movilidad |
| WIMP | Ventanas, iconos, puntero | Consistencia visual | Atado a pantalla 2D |
| Puntos de interés/3D | Objetos y espacio | Memoria espacial | Desorientación y fatiga |

Rogers et al. (2023) agrupan la actividad en cuatro tipos: **instruir**, **conversar**, **manipular** y **explorar**.

## Interacción multimodal y arquitectura de fusión

Oviatt (1999) desmonta cuatro mitos: las modalidades suelen ser complementarias, no redundantes; el gesto suele preceder a la palabra deíctica entre 200 y 1000 ms; el uso multimodal aumenta con ruido o dificultad; y varios canales reducen errores globales.

En la **fusión temprana** (López-Cózar, 2005) se unen características de bajo nivel antes de clasificar: captura correlaciones finas pero exige sincronización estricta y cae si falla un sensor. La **fusión tardía** combina hipótesis semánticas en una ventana $\Delta t$ de 1 a 3 s: es modular y tolera fallos.

## Modalidades sensoriales de salida

Lo **háptico** une percepción cutánea y cinestésica (Kortum, 2008). Los mecanorreceptores cutáneos son:

| Receptor | Perfil | Banda o función |
| :--- | :--- | :--- |
| Merkel (SA I) | Lento, 2 a 3 mm | Presión y relieve (0.4 a 15 Hz) |
| Meissner (RA I) | Rápido | Deslizamiento y textura (10 a 50 Hz) |
| Pacini (RA II) | Ultrarrápido, amplio | Vibración (200 a 250 Hz óptima) |
| Ruffini (SA II) | Lento, extenso | Estiramiento y ángulo articular |

Los motores ERM (40 a 80 ms) acoplan amplitud y frecuencia. Los LRA (175 a 240 Hz, 10 a 15 ms) excitan Pacini. Los piezoeléctricos bajan de 1 ms (50 a 500 Hz) pero piden 60 a 120 V. La fuerza cinestésica opera en bucles de 1000 Hz.

Los **iconos auditivos** usan sonidos cotidianos fáciles de aprender pero poco aptos para eventos abstractos; los **earcons** emplean motivos musicales jerárquicos. El **olfato digital** sufre persistencia residual y habituación. El **gusto** usa microinyección o estimulación eléctrica y térmica para los cinco sabores.

## Pantallas multitáctiles y seguimiento ocular

Las pantallas PCAP miden $\Delta C_m(i,j)$ entre filas Tx y columnas Rx de ITO (60 a 240 Hz). La autocapacidad no distingue varios dedos sin ambigüedad; la capacitancia mutua sí permite multitáctil real. El *firmware* aplica después centroide ponderado y rechazo de palma. En Android `MotionEvent` exige guardar `pointerId` y usar `findPointerIndex(id)` en vez de retener `pointerIndex`; `GestureDetector` y `ScaleGestureDetector` cubren gestos comunes.

La video-oculografía PCCR (infrarrojo de 850 nm, error 0.5 a 1.0 grados) distingue **fijaciones** (150 a 400 ms, 2 grados foveales) y **sacadas** (20 a 80 ms, hasta 700 grados/s con supresión sacádica). Clicar solo con la mirada causa el **toque de Midas**; se evita combinando mirada y confirmación manual. El *dwell* de más de 600 ms se reserva para usuarios con movilidad reducida severa.

## Interfaces Cerebro-Computador (BCI)

Una BCI comunica el cerebro con un dispositivo sin vías neuromusculares (Kortum, 2008). En EEG no invasivo (10-20) destacan **P300** (Pz/Cz, 300 ms, 15 a 30 bits/min), **SSVEP** (O1/O2/Oz, 30 a 60 bits/min, fatiga visual) e **imaginación motora** (ERD en $\mu$ 8-12 Hz y $\beta$ 13-30 Hz, C3/C4, analfabetismo BCI del 15\% al 20\%).

## Interacción bimanual

En el modelo asimétrico de Guiard, la mano no dominante fija el marco espacial grueso y la dominante ejecuta operaciones finas dentro de él.

## Errores frecuentes

- Suponer que voz y gesto son redundantes y simultáneos.
- Guardar `pointerIndex` entre `ACTION_MOVE` en vez de `pointerId`.
- Usar la mirada pura para pulsar botones sin confirmación.
- Elegir motores ERM para simular clics secos en banda de Pacini.

# Tema 3. Entornos virtuales, aumentados y mixtos

La computación espacial rodea al usuario y coordina óptica, seguimiento y metáforas 3D (Sherman y Craig, 2018; LaValle, 2023).

## El continuo de virtualidad y sus definiciones formales

Milgram y Kishino (1994) unen en un eje continuo **entorno real**, **Realidad Aumentada (RA)** (mundo físico dominante con gráficos virtuales), **Virtualidad Aumentada (VA)** (mundo digital con elementos reales) y **Realidad Virtual (RV)** (entorno sintético cerrado). Realidad Extendida (XR) engloba todo el espectro.

Para Sherman y Craig (2018), la RV requiere cuatro elementos: mundo virtual, **inmersión** (sensorial y presencia mental), realimentación sensorial e interactividad. Slater (2009) diferencia *Place Illusion* (estar allí) y *Plausibility Illusion* (coherencia causal).

Según Azuma (1997), un sistema es RA solo si cumple tres condiciones simultáneas: combina real y virtual, es interactivo en tiempo real y registra los objetos virtuales en 3D respecto al mundo físico. Un rótulo fijo en pantalla es un HUD plano, no RA.

## Óptica estereoscópica y arquitecturas de visores

La profundidad combina pistas monoculares, paralaje de movimiento y estereopsis (IPD media de 63 mm). Casi todos los visores fijan un único plano focal a 1.5 a 2.5 m; al enfocar objetos virtuales cercanos (por ejemplo 30 cm), los ojos convergen pero el cristalino acomoda lejos, generando el **conflicto vergencia-acomodación (VAC)**, causa de fatiga ocular y cefalea (LaValle, 2023; Hainich, 2009).

Las lentes **Fresnel** son ligeras pero producen *god rays*. Las **pancake** pliegan luz polarizada, reducen grosor a la mitad y mejoran bordes, aunque absorben del 75\% al 85\% de la luz. La nitidez real se mide en píxeles por grado (PPD): 2000 px en 100 grados de FOV dan 20 PPD frente a 60 PPD del ojo sano (*screen-door effect*). El FOV humano ronda 200 grados binoculares frente a 90-110 grados en visores actuales.

| Criterio | OST (Optical See-Through) | VST (Video See-Through) |
| :--- | :--- | :--- |
| Visión real | Directa (guía de ondas) | Indirecta (cámaras y pantallas) |
| Fallo eléctrico | Segura: se ve el entorno | Crítica: ceguera súbita |
| Oclusión | Muy difícil (suma luz) | Sencilla (por píxel) |
| Latencia | Real 0 ms; virtual retrasada | Sincronizables en el fotograma |
| FOV aumentado | Estrecho (30 a 55 grados) | Amplio (95 a 115 grados) |

## Tracking 6DoF, presupuesto de latencia y mareo cinemático

Un rastreo **3DoF** mide solo rotación (*yaw*, *pitch*, *roll*). Uno **6DoF** añade traslación $(x, y, z)$, sea *outside-in* (estaciones externas) o *inside-out*. El método autónomo estándar une **VIO** y **SLAM**: la IMU muestrea a 500-1000 Hz y las cámaras corrigen la deriva a 30-90 Hz triangulando puntos fijos.

Para evitar **mareo cinemático**, la latencia *motion-to-photon* debe ser menor de **20 ms** (ideal 10-12 ms; a 90 Hz el fotograma dura 11.1 ms). **Asynchronous Timewarp (ATW)** o **Spacewarp (ASW)** leen la IMU justo antes del *scanout* (menos de 2 ms) y reproyectan el fotograma para ajustar la orientación final.

El mareo nace del conflicto entre flujo óptico periférico y oído interno en reposo. Se mitiga usando teletransporte en vez de locomoción continua, aplicando viñeteado dinámico (*tunneling*) y evitando bloquear la cámara frente al giro físico de la cabeza.

## Metáforas de interacción 3D según Bowman

Bowman (2004) separa selección/manipulación, locomoción y control del sistema. En alcance manual y lejano destacan: mano virtual 1:1 (hasta unos 0.7 m), técnica **Go-Go** (Poupyrev et al., 1996) con $R_v = R_r + k(R_r - D)^2$ para $r > D$, *ray-casting* (rápido a distancia pero sensible al temblor: 1 grado barre 35 cm a 20 m), **HOMER** (selecciona con rayo y manipula con mano en el objeto) y **WIM** (*World in Miniature*, maqueta a escala en la mano no dominante).

En locomoción (*travel*), frente a la marcha continua con riesgo de mareo existen el teletransporte parabólico, *walking-in-place* y *Redirected Walking* (curvaturas imperceptibles de 1 a 3 grados/m en salas de 6 a 10 m).

## Errores frecuentes

- Llamar RA a un gráfico 2D fijo que incumple el registro 3D de Azuma.
- Medir calidad óptica solo en megapíxeles sin calcular los PPD.
- Esperar oclusión opaca fácil en visores OST que solo suman luz.
- Acelerar en locomoción continua sin viñeteado periférico ni referencia física.

# Tema 4. Interacción basada en gestos y movimiento

En gestos aéreos faltan soporte mecánico y frontera binaria entre reposo y orden, por lo que el sistema debe resolver segmentación (*gesture spotting*), reconocimiento y fatiga (Wigdor y Wixon, 2011).

## Taxonomías de gestos y ergonomía física

Según Kendon y McNeill (Wobbrock, 2007; Rogers et al., 2023), los gestos son **deícticos** (señalan), **icónicos y metafóricos** (imitan forma o acción), **emblemáticos y simbólicos** (convención cultural) o **manipulativos continuos** (control fotograma a fotograma). Por su dinámica se dividen en discretos/balísticos y continuos.

Sin apoyo de mesa aparece el **efecto brazo de gorila**. **Consumed Endurance** (Hincapié et al., 2014) mide la fatiga frente al aguante del hombro: elevar la mano a los ojos multiplica la fatiga por más de 3 respecto a la cintura o la mesa. Convienen zonas bajas, microgestos y ráfagas cortas.

## Sensores inerciales (IMU) y fusión complementaria

1. Acelerómetro: mide $\mathbf{a}_m = \mathbf{a}_{\mathrm{lin}} - \mathbf{g}$; estima inclinación en reposo, ruidoso en movimiento y ciego a *yaw*.
2. Giróscopo: mide velocidad angular por Coriolis; ágil pero al integrar sufre **deriva angular** (0.1 grados/s suman 6 grados/min).
3. Magnetómetro: fija el norte (*yaw*), pero se altera con acero o motores (*hard-iron* y *soft-iron*).

El **filtro complementario** une giróscopo paso alto y acelerómetro paso bajo:

$$\hat{\theta}_k = \alpha(\hat{\theta}_{k-1} + \omega_k\,\Delta t) + (1 - \alpha)\,\theta_{\mathrm{acel},k}$$

Con $\alpha \in [0.95, 0.99]$ ($\Delta t = 10$ ms y $\alpha = 0.98$ dan $\tau \approx 0.49$ s) frena la deriva. EKF y Madgwick sobre cuaterniones unitarios evitan el bloqueo cardánico.

## Visión de profundidad

Las cámaras activas y pasivas miden la coordenada $Z$ (Webb, 2012):

| Tecnología | Principio | Ventajas | Limitaciones |
| :--- | :--- | :--- | :--- |
| Luz estructurada (Kinect v1) | Patrón IR deformado | Precisa a 0.8-3.5 m; bajo coste | Falla al sol; interfiere con otros proyectores |
| ToF (Kinect v2, Azure) | Desfase o retardo IR | Estable; tolera superficies lisas | *Multipath* y luz solar |
| Estéreo IR activo (Leap Motion) | Disparidad entre 2 cámaras IR | 115-200 fps; 10-80 cm | Alcance corto; calibración estéreo |

En cuerpo completo tipo Kinect, bosques aleatorios (*Random Decision Forests*) etiquetan partes anatómicas por píxel.

## Leap Motion y TouchFree

Leap Motion cubre de 10 a 60-80 cm (140 por 120 grados, 115-120 fps, IR 850 nm). Su eje dextrógiro en mm coloca $+X$ derecha, $+Y$ arriba y $+Z$ hacia el usuario. Cada `Frame` contiene manos (`grabStrength`, `pinchStrength`), cinco dedos y cuatro huesos. El SDK clásico incluye `Circle`, `Swipe`, `KeyTap` y `ScreenTap` (empuje en $-Z$).

TouchFree adapta pantallas 2D sin contacto con *AirPush* (histéresis de liberación) y *Hover and Hold* (600 a 800 ms). Para estabilizar el cursor usa el **filtro 1 Euro** (Casiez, Roussel y Vogel, 2012): $f_c = f_{c,\min} + \beta|\dot{\hat{x}}_i|$, que suaviza el temblor en reposo y anula el retardo al acelerar.

## Reconocimiento de gestos: algoritmos clásicos

**Dynamic Time Warping (DTW)** alinea trayectorias de distinta velocidad con $D(i,j) = d(q_i, c_j) + \min\{D(i-1,j), D(i,j-1), D(i-1,j-1)\}$. La banda de Sakoe-Chiba ($|i-j| \le r$) baja el coste de $\mathcal{O}(nm)$ a $\mathcal{O}(nr)$.

La familia **\$1**, **\$P** y **\$Q** (Wobbrock, 2007) clasifica con pocos ejemplos. El proceso de \$1 (un trazo) sigue cuatro pasos:

1. Remuestrear a $N = 64$ puntos equidistantes.
2. Rotar según el ángulo indicativo desde centroide al primer punto.
3. Escalar al cuadrado unitario.
4. Buscar por sección áurea el ángulo óptimo frente a cada plantilla.

\$P admite varios trazos como nube de puntos y \$Q precalcula tablas para correr en menos de 1 ms. Para vocabularios amplios y *gesture spotting* continuo se usan HMM (con estados basura) o redes temporales (LSTM, TCN, *Transformers*).

## Errores frecuentes

- Integrar un giróscopo sin corrección y acumular deriva angular.
- Colocar el sensor aéreo a altura de ojos y provocar brazo de gorila.
- Invertir el eje $Z$ en Leap Motion ($+Z$ apunta al usuario).
- Usar un filtro paso bajo fijo que añade retardo en gestos rápidos.
- Comparar gestos de velocidad variable con distancia euclídea simple.

# Tema 5. Computación ubicua e interacción móvil

La computación ubicua integra sensores y actuadores discretos en el entorno para colaborar en segundo plano (Weiser, 1991; Krumm, 2018).

## Fundamentos y computación consciente del contexto

Weiser (1991) distingue tres escalas: **Tabs** (centímetros, uso personal), **Pads** (decímetros, tabletas o móviles compartibles) y **Boards** (metros, pizarras y quioscos públicos). La **Tecnología Calma** opera en la periferia atencional y solo reclama el foco cuando procede. **Tangible Bits** (Ishii y Ullmer, 1997) convierte objetos físicos en entrada y salida a la vez.

Dey (2001) define **contexto** como cualquier información útil para caracterizar la situación de una entidad relevante (persona, lugar u objeto). Un sistema es **consciente del contexto** si la usa para ofrecer servicios pertinentes a la tarea. Las categorías primarias son ubicación, identidad, tiempo y actividad. El ciclo arquitectónico tiene cuatro etapas:

1. Adquisición de datos sensoriales brutos.
2. Abstracción e interpretación semántica.
3. Gestión de incertidumbre de la inferencia.
4. Disparo de reglas o políticas de adaptación.

## Arquitectura sensorial en Android: SensorManager

`SensorManager` define ejes dextrógiros fijos a la carcasa y separa sensores físicos de compuestos o virtuales.

| Categoría | Sensores | Uso habitual |
| :--- | :--- | :--- |
| Movimiento | `ACCELEROMETER`, `GYROSCOPE`, `GRAVITY`, `LINEAR_ACCELERATION`, pasos | Actividad, gestos y marcha |
| Posición | `MAGNETIC_FIELD`, `PROXIMITY`, `ROTATION_VECTOR` | Orientación 3D y proximidad |
| Ambientales | `LIGHT`, temperatura, `PRESSURE` | Brillo y estimación de planta |

Para evitar el bloqueo cardánico (*gimbal lock*) cerca de 90 grados se descarta `TYPE_ORIENTATION` y se lee `TYPE_ROTATION_VECTOR` (o `TYPE_GAME_ROTATION_VECTOR` si no interesa la referencia magnética), procesado con `getRotationMatrixFromVector()` y `remapCoordinateSystem()`.

Como el GPS supera $\pm 15$ m de error vertical interior, la planta se estima con **barómetro** (`TYPE_PRESSURE`, aprox. 1 hPa cada 8.4 m) y la fórmula hipsométrica:

$$h = 44330\left[1 - \left(\frac{P}{P_0}\right)^{1/5.255}\right]$$

No conviene fijar $P_0 = 1013.25$ hPa porque cambia con la meteorología; se calibra en la entrada o se usa $\Delta h$ relativa. El ahorro energético sigue tres pasos:

1. Elegir la tasa mínima (`NORMAL`, `UI` o `GAME`) en vez de `FASTEST`.
2. Desregistrar `SensorEventListener` en `onPause()`.
3. Activar *sensor batching* por FIFO hardware con `maxReportLatencyUs`.

## Localización exterior e interior

Los sistemas **GNSS** (GPS, Galileo, GLONASS, BeiDou) usan el elipsoide **WGS84** y miden pseudodistancias $\rho_i = \sqrt{(x_i-x_u)^2+(y_i-y_u)^2+(z_i-z_u)^2} + c\,\delta t_u$. Exigen al menos **cuatro satélites** para despejar posición 3D y sesgo de reloj $\delta t_u$ (1 ms equivale a 300 km). `FusedLocationProviderClient` supera a `GPS_PROVIDER` al combinar GNSS, Wi-Fi, celdas e IMU.

En interiores el satélite pierde señal por atenuación y *multipath*:

| Tecnología | Principio | Ventaja | Limitación |
| :--- | :--- | :--- | :--- |
| Balizas BLE | $\mathrm{RSSI}(d)=\mathrm{RSSI}(d_0)-10n\log_{10}(d/d_0)+X_\sigma$ ($n\in[2,4]$) | Cobertura de sala | Ruido tras 5-8 m; pide EMA o Kalman |
| NFC (13.56 MHz) | Inducción pasiva ($<4$-10 cm, NDEF) | Certeza sin batería | Exige acercamiento |
| Códigos QR | Lectura óptica | *Fallback* universal barato | Acción manual explícita |

## Geocercas y control de histéresis

`GeofencingClient` gestiona círculos $(lat, lon, R)$ con transiciones `ENTER`, `DWELL` (`loiteringDelay`) y `EXIT`. Radios bajo 50 m en GPS exterior generan efecto *ping-pong*. Se evita uniendo **histéresis espacial** ($R_{\mathrm{in}} + \Delta R$) y **temporal** (`DWELL` con $\tau_d \ge 30$ a 60 s o apoyo BLE).

## Arquitecturas multi-dispositivo y privacidad

Para enlazar quioscos y móviles destacan **WebSockets** (TCP bidireccional) y **MQTT** (publicación/suscripción ligero con QoS). En **privacidad por diseño** se procesa en el borde (*edge computing*), se rotan identificadores BLE, se minimiza la granularidad espacial y se ofrece consentimiento con *opt-out*.

## Errores frecuentes

- Usar ángulos de Euler o `TYPE_ORIENTATION` y sufrir *gimbal lock*.
- Fijar $P_0 = 1013.25$ hPa en el barómetro sin calibración relativa.
- Creer que bastan tres satélites GNSS ignorando el sesgo de reloj.
- Configurar geocercas pequeñas sin histéresis espacial ni `DWELL`.
- Dejar sensores activos a `SENSOR_DELAY_FASTEST` en segundo plano.

# Tema 6. Interfaces conversacionales y sistemas de diálogo oral

El canal oral presenta una asimetría cognitiva: hablar es rápido (150 a 200 palabras/min), pero escuchar es secuencial y efímero (Kortum, 2008; Hempel, 2008). Con la memoria de trabajo acotada a $4 \pm 1$ unidades, las listas largas por voz colapsan antes que en pantalla.

## Arquitectura de un Sistema de Diálogo Hablado (SDS)

Un SDS encadena **ASR**, **NLU**, **DM**, **NLG** y **TTS** (López-Cózar, 2005; McTear, 2016). El **ASR** procesa el audio en tres etapas:

1. Detección de voz (VAD) y ventaneado Hamming (20 a 25 ms, paso de 10 ms).
2. FFT y filtros Mel: coeficientes MFCC (DCT) en sistemas clásicos o espectrogramas *log-Mel* en neuronales.
3. Decodificación: modelos híbridos HMM-DNN buscan $\hat{W} = \arg\max_W P(X \mid W) P(W)$; los *End-to-End* (CTC, RNN-T, *Transformers* como Whisper) aprenden audio a texto de forma conjunta y toleran mejor acentos e idiomas.

La tasa de error **WER** es $(S + D + I)/N$ (sustituciones, borrados, inserciones entre palabras de referencia); puede superar el 100\% si abundan inserciones.

El **NLU** extrae **intención** (*intent*), **ranuras** (*slots*) y resuelve anáforas y elipsis del historial.

## Gestión de Diálogo: iniciativa, estado y grounding

El **DM** sigue el estado (DST), consulta APIs y decide la siguiente acción. La iniciativa fija quién guía el turno (López-Cózar, 2005):

| Iniciativa | Comportamiento | Cuándo conviene |
| :--- | :--- | :--- |
| Del sistema | Pregunta campo a campo en orden rígido | Ruido alto, tareas críticas o ASR limitado |
| Del usuario | Órdenes libres sin guion | Consultas rápidas de alcance claro |
| Mixta | Guía si faltan datos; acepta varios *slots* a la vez | Asistentes y quioscos multitemáticos |

Hay cuatro paradigmas de DM: autómatas de estados finitos (rígidos), marcos (*frame-based / slot-filling*, iniciativa mixta), **POMDP** (gestión estadística de incertidumbre) y gestores híbridos con grandes modelos de lenguaje y llamadas verificadas a herramientas (*function calling*).

**NLG** redacta mensajes breves según las máximas de Grice y **TTS** sintetiza voz neuronal con etiquetas **SSML** (`<say-as>`, `<break>`, `<prosody>`).

## Fiabilidad comercial y recuperación ante errores

Los sistemas en producción aplican técnicas de tolerancia a fallos (Suendermann, 2011). El **barge-in** permite interrumpir al TTS, pero exige cancelación de eco acústico (AEC) para no transcribir el altavoz. La **confirmación implícita** ahorra turnos; la **explícita** se reserva para dudas medias o acciones irreversibles.

La política de **doble umbral** $(\theta_{\mathrm{baja}}, \theta_{\mathrm{alta}})$ ejecuta con confirmación implícita sobre $\theta_{\mathrm{alta}}$, pide confirmación explícita en el rango medio y, bajo $\theta_{\mathrm{baja}}$ o tras *timeout*, aplica dos pasos:

1. Reformular el mensaje ofreciendo un ejemplo concreto, sin repetir la frase literal.
2. Tras dos fallos seguidos, degradar de forma multimodal hacia botones, teclado o QR.

En entornos multilingües se emplea detección automática de idioma (unos 1.5 s) o selectores ISO sincronizados. La voz combinada con señalamiento mediante fusión tardía reduce errores de entidades y tiempo de tarea (López-Cózar, 2005).

## Evaluación de sistemas de diálogo: PARADISE y SASSI

El WER aislado no refleja la experiencia completa. **PARADISE** (Walker et al., 1997) modela la satisfacción $S$ con el éxito de tarea $\kappa$ (corregido por azar) menos costes $c_i$ de eficiencia y calidad normalizados (*z-scores*):

$$S = \alpha\,\mathcal{N}(\kappa) - \sum_i w_i\,\mathcal{N}(c_i)$$

En lo subjetivo, **SASSI** (Hone y Graham) evalúa 34 ítems Likert en seis factores: precisión percibida, simpatía, carga cognitiva, molestia, habitabilidad y velocidad. Antes de entrenar modelos, las pruebas **Mago de Oz** simulan el sistema con un operador oculto para recoger frases espontáneas.

## Errores frecuentes

- Evaluar un sistema oral solo por WER ignorando turnos y costes en PARADISE.
- Recitar listas de ocho opciones por TTS y saturar la memoria auditiva.
- Activar *barge-in* sin cancelación de eco acústico.
- Repetir el mismo aviso tras fallos seguidos sin ofrecer alternativa multimodal.
- Pedir confirmación explícita ante alta confianza, disparando turnos y molestia.
