# Representación, Filtrado Espacial y Detección de Bordes

## Tema 2: Fundamentos del Procesado Bidimensional y Operadores Diferenciales

El presente capítulo aborda los principios matemáticos y algorítmicos que gobiernan la manipulación de la señal de imagen en el dominio espacial. Comprende desde la naturaleza física de la formación de la imagen y su discretización digital, pasando por la teoría del filtrado lineal y no lineal, hasta los operadores de gradiente y el detector de bordes óptimo de Canny.

\vspace{0.4cm}

### 1. Formación y Representación de la Imagen Digital

Una imagen en el plano continuo puede modelarse como una función bidimensional de intensidad lumínica $f(x, y)$, donde $(x, y)$ denotan las coordenadas espaciales en el plano de proyección y el valor escalar $f(x, y)$ representa la irradiancia o energía luminosa por unidad de área recibida por el sensor.

Desde el punto de vista radiométrico, la energía captada en cada punto de la escena viene determinada por dos componentes primordiales:

$$f(x, y) = i(x, y) \cdot r(x, y)$$

donde $i(x, y) \in (0, \infty)$ representa la componente de iluminación incidente procedente de las fuentes luminosas del entorno, y $r(x, y) \in [0, 1]$ es el coeficiente de reflectancia intrínseco de los materiales de la superficie observada.

\vspace{0.3cm}

#### Muestreo y Cuantización

Para su procesamiento en arquitecturas digitales, la señal continua $f(x, y)$ debe someterse a dos etapas sucesivas de discretización:

\vspace{0.3cm}

1. **Muestreo Espacial (*Sampling*):** Discretización de las coordenadas espaciales $(x, y)$ sobre una rejilla regular de $M \times N$ elementos, dando lugar a los píxeles (*picture elements*). Si el periodo de muestreo no cumple el teorema de Nyquist-Shannon respecto a las frecuencias espaciales más altas de la escena óptica, se producen artefactos de solapamiento espectral (*aliasing*).
2. **Cuantización de Amplitud (*Quantization*):** Mapeo del rango continuo de irradiancia a un conjunto finito de $L$ niveles discretos. Habitualmente se emplean representaciones de 8 bits por canal ($L = 2^8 = 256$, en el rango entero $[0, 255]$), o representaciones normalizadas en coma flotante $\in [0.0, 1.0]$.

En imágenes multicanal o a color, la señal se representa mediante una función vectorial:

$$\mathbf{I}(x, y) = \begin{bmatrix} I_R(x, y) \\ I_G(x, y) \\ I_B(x, y) \end{bmatrix}$$

La conversión habitual a escala de grises (la que usa OpenCV en `cvtColor`) es una media ponderada de los canales que da más peso al verde, porque el ojo humano es más sensible a él (los pesos vienen de la norma de televisión ITU-R BT.601, fuera de temario):

$$Y(x, y) = 0.299 \cdot I_R(x, y) + 0.587 \cdot I_G(x, y) + 0.114 \cdot I_B(x, y)$$

\vspace{0.4cm}

### 2. Filtrado Espacial Lineal: Correlación y Convolución

El filtrado en el dominio espacial consiste en sustituir el valor de cada píxel de la imagen de entrada por una combinación ponderada de las intensidades de sus píxeles vecinos dentro de una ventana de soporte local. La matriz de ponderaciones que define los coeficientes de dicha ventana recibe el nombre de máscara, filtro o *kernel* $h$ de tamaño $(2k+1) \times (2k+1)$.

\vspace{0.3cm}

#### Correlación Cruzada (*Cross-Correlation*)

La correlación cruzada bidimensional desplaza directamente el kernel $h$ sobre la imagen $I$ sin modificar la orientación relativa de sus índices:

$$(I \otimes h)(x, y) = \sum_{u=-k}^{k} \sum_{v=-k}^{k} I(x+u, y+v) \, h(u, v)$$

La correlación cruzada mide el grado de coincidencia o similitud local entre la estructura del kernel y el vecindario del píxel. Se emplea extensamente en técnicas de emparejamiento de plantillas (*template matching*). Sin embargo, la correlación carece de la propiedad asociativa y conmutativa respecto a la combinación sucesiva de filtros.

\vspace{0.3cm}

#### Convolución Lineal Bidimensional (*Convolution*)

La convolución lineal invierte espacialmente el kernel en ambos ejes coordenados (equivalente a una rotación de $180^\circ$) antes de calcular el producto escalar ponderado:

$$(I * h)(x, y) = \sum_{u=-k}^{k} \sum_{v=-k}^{k} I(x-u, y-v) \, h(u, v) = \sum_{u=-k}^{k} \sum_{v=-k}^{k} I(x+u, y+v) \, h(-u, -v)$$

La inversión de índices dota a la convolución de propiedades algebraicas fundamentales en el análisis de sistemas lineales e invariantes a la traslación (LSI, *Linear Shift-Invariant*):

\vspace{0.3cm}

- **Conmutatividad:** $I * h = h * I$.
- **Asociatividad:** $I * (h_1 * h_2) = (I * h_1) * h_2$. Permite prefusionar múltiples filtros en un único kernel equivalente mediante $h_{eq} = h_1 * h_2$, reduciendo el coste computacional.
- **Distributividad respecto a la suma:** $I * (h_1 + h_2) = (I * h_1) + (I * h_2)$.
- **Equivariancia ante traslación:** Si $T_{\Delta}$ es un operador de desplazamiento espacial puro tal que $T_{\Delta}(I)(x, y) = I(x - x_0, y - y_0)$, entonces $T_{\Delta}(I * h) = (T_{\Delta} I) * h$.

\vspace{0.3cm}

#### Tratamiento de Condiciones de Frontera

Al evaluar la convolución cerca de los bordes exteriores de la matriz de tamaño $M \times N$, el soporte del kernel sobresale de las dimensiones válidas de la imagen. Existen cuatro estrategias analíticas para resolver estas discontinuidades de frontera:

\vspace{0.3cm}

1. **Relleno con ceros (*Zero Padding*):** Asume que todos los píxeles fuera del dominio de la imagen tienen intensidad nula. Introduce una caída artificial de energía que oscurece el perímetro de la imagen filtrada.
2. **Replicación de borde (*Clamp / Border Replicate*):** Extiende el valor del píxel frontera más próximo de forma constante. Evita contrastes bruscos espurios.
3. **Reflexión o Simetría (*Reflect / Mirroring*):** Refleja la señal hacia el interior en torno al eje de la frontera. Mantiene la continuidad de la intensidad en la frontera, aunque no necesariamente la de su derivada, y reduce los artefactos de alta frecuencia.
4. **Periódica o Toroidal (*Wrap around*):** Conecta el borde superior con el inferior y el izquierdo con el derecho. Es la condición implícita en la convolución circular mediante la Transformada Rápida de Fourier (FFT).

\vspace{0.4cm}

### 3. Filtros Lineales de Suavizado: Box Filter frente al Filtro Gaussiano

El suavizado espacial (*smoothing*) tiene por objeto atenuar las fluctuaciones rápidas debidas a ruido aditivo independiente, actuando como un filtro paso bajo (*low-pass filter*).

\vspace{0.3cm}

#### Filtro de Media (*Box Filter*)

El filtro de caja asigna ponderaciones uniformes a todas las posiciones del vecindario dentro de un soporte $K \times K$:

$$h_{\text{box}}(u, v) = \frac{1}{K^2}, \quad \forall (u, v) \in \left[-\frac{K-1}{2}, \frac{K-1}{2}\right]^2$$

Aunque resulta computacionalmente trivial, presenta dos desventajas analíticas graves:
- Asigna el mismo peso a un píxel contiguo al centro que a un píxel ubicado en los vértices del vecindario.
- Su respuesta en el dominio frecuencial es una función sinc bidimensional ($\text{sinc}(u)\text{sinc}(v)$), caracterizada por lóbulos secundarios prominentes que introducen frecuencias espurias y artefactos visuales en forma de bandas rectangulares (*ringing* y efecto de cuadrícula).

\vspace{0.3cm}

#### El Filtro Gaussiano y sus Propiedades Analíticas

La función gaussiana continua bidimensional isotrópica centrada en el origen se formula como:

$$G_{\sigma}(x, y) = \frac{1}{2\pi\sigma^2} \exp\left(-\frac{x^2 + y^2}{2\sigma^2}\right)$$

donde $\sigma$ es la desviación típica que parametriza la escala o anchura efectiva del filtro. Sus propiedades distintivas son:

\vspace{0.3cm}

- **Isotropía (Simetría Circular):** La respuesta depende exclusivamente de la distancia euclídea al origen $r = \sqrt{x^2+y^2}$. Suaviza con igual intensidad en todas las direcciones del plano.
- **Respuesta Frecuencial Óptima:** La transformada de Fourier de una gaussiana en el espacio es otra gaussiana en la frecuencia. Carece de lóbulos secundarios, lo que garantiza que no introduce artefactos oscilatorios ni altas frecuencias espurias.
- **Teorema de Convolución de Gaussianas:** La convolución sucesiva de dos filtros gaussianos con parámetros $\sigma_1$ y $\sigma_2$ equivale a aplicar una única gaussiana con varianza acumulada:
  $$G_{\sigma_1} * G_{\sigma_2} = G_{\sqrt{\sigma_1^2 + \sigma_2^2}}$$
- **Separabilidad Computacional:** La función gaussiana bidimensional se descompone en el producto exacto de dos gaussianas unidimensionales independientes:
  $$G_{\sigma}(x, y) = \left( \frac{1}{\sqrt{2\pi}\sigma} \exp\left(-\frac{x^2}{2\sigma^2}\right) \right) \cdot \left( \frac{1}{\sqrt{2\pi}\sigma} \exp\left(-\frac{y^2}{2\sigma^2}\right) \right) = G_{\sigma}(x) \cdot G_{\sigma}(y)$$
  En virtud de la asociatividad de la convolución:
  $$I * G_{\sigma}(x, y) = (I * G_{\sigma}(x)) * G_{\sigma}(y)$$
  Esta descomposición reduce la complejidad algorítmica de aplicar un kernel de $K \times K$ píxeles de $O(K^2)$ operaciones por píxel a tan solo $O(2K)$, permitiendo aceleraciones de más de un orden de magnitud en kernels medianos y grandes.

Para discretizar el kernel en una matriz de tamaño $(2k+1) \times (2k+1)$, se trunca habitualmente el soporte a una distancia de $k = \lceil 3\sigma \rceil$, abarcando el $99.73\%$ de la masa en cada dimensión (en torno al $99.46\%$ en 2D), y se normalizan los coeficientes resultantes dividiendo entre la suma total para garantizar ganancia unitaria en continua (preservación del nivel medio de iluminación).

\vspace{0.4cm}

### 4. Filtros No Lineales y Transformaciones Estadísticas

Cuando el ruido de la imagen no es de naturaleza gaussiana aditiva, los operadores lineales no consiguen desacoplar el ruido de las aristas genuinas.

\vspace{0.3cm}

#### Filtro de Mediana (*Median Filter*)

El filtro de mediana sustituye el píxel central por el valor mediano estadístico de las intensidades contenidas en su ventana local:

$$I_{\text{med}}(x, y) = \text{mediana}\left(\{I(x+u, y+v) \mid -k \le u, v \le k\}\right)$$

Es especialmente efectivo frente a ruido de tipo impulso (*sal y pimienta*). Debido a que la mediana es un estimador estadístico robusto de orden, descarta valores extremos atípicos sin promediarlos, preservando con gran fidelidad la nitidez de los bordes rectilíneos y contrastados.

\vspace{0.3cm}

#### Umbralización Óptima: Algoritmo de Otsu

La umbralización global (*thresholding*) segmenta una imagen $I$ en dos clases (fondo y primer plano) mediante un valor de corte $T$:

$$B(x, y) = \begin{cases} 1 & \text{si } I(x, y) \ge T \\ 0 & \text{si } I(x, y) < T \end{cases}$$

El algoritmo de Otsu (1979) calcula de forma analítica el umbral óptimo $T^*$ maximizando la varianza entre clases $\sigma_B^2(T)$, o equivalentemente minimizando la varianza intraclase $\sigma_W^2(T)$:

$$\sigma_B^2(T) = \omega_0(T) \omega_1(T) [\mu_0(T) - \mu_1(T)]^2$$

donde $\omega_0(T)$ y $\omega_1(T)$ son las probabilidades acumuladas de cada clase bajo el histograma normalizado, y $\mu_0(T), \mu_1(T)$ son sus medias respectivas. Este criterio no requiere parámetros heurísticos y converge evaluando directamente las frecuencias acumuladas del histograma.

\vspace{0.4cm}

### 5. Detección de Bordes y Operadores Diferenciales

Un borde o arista (*edge*) en una imagen se define como una discontinuidad local significativa en la función de intensidad luminosa, originada comúnmente por saltos de profundidad geométrica, cambios en la orientación normal de la superficie o variaciones en la reflectancia del material.

\vspace{0.3cm}

#### Operadores de Gradiente de Primer Orden

Para una función continua $f(x, y)$, el gradiente espacial es un campo vectorial bidimensional orientado en la dirección de máxima variación de intensidad:

$$\nabla f(x, y) = \begin{bmatrix} \frac{\partial f}{\partial x} \\ \frac{\partial f}{\partial y} \end{bmatrix}$$

En el dominio discreto de la imagen digital, las derivadas parciales se aproximan mediante diferencias finitas:
- Diferencia hacia adelante: $\frac{\partial I}{\partial x} \approx I(x+1, y) - I(x, y)$
- Diferencia centrada: $\frac{\partial I}{\partial x} \approx \frac{I(x+1, y) - I(x-1, y)}{2}$

Los núcleos de derivación combinan la diferenciación en un eje con el suavizado en el eje ortogonal para amortiguar el ruido:

\vspace{0.3cm}

- **Filtro de Sobel (3x3):**
  $$S_x = \begin{bmatrix} -1 & 0 & +1 \\ -2 & 0 & +2 \\ -1 & 0 & +1 \end{bmatrix}, \quad S_y = \begin{bmatrix} -1 & -2 & -1 \\ 0 & 0 & 0 \\ +1 & +2 & +1 \end{bmatrix}$$
  El operador de Sobel es separable en el producto de una máscara de suavizado binomial $[1, 2, 1]^T$ y un operador de diferencia finita centrada $[-1, 0, 1]$.

A partir de los mapas de respuesta $g_x = I * S_x$ y $g_y = I * S_y$, se obtienen la magnitud escalar y el ángulo de orientación del gradiente en cada píxel:

$$M(x, y) = \|\nabla I(x, y)\| = \sqrt{g_x^2(x, y) + g_y^2(x, y)}$$

$$\theta(x, y) = \text{atan2}(g_y(x, y), g_x(x, y)) \in [-\pi, \pi]$$

La magnitud mide la fuerza del contraste local, mientras que $\theta(x, y)$ es el vector normal ortogonal a la dirección tangente a lo largo del contorno del borde.

\vspace{0.3cm}

#### Operadores de Segundo Orden: La Laplaciana y Laplaciana de Gaussiana (LoG)

La Laplaciana es un operador diferencial isotrópico de segundo orden definido como la divergencia del gradiente:

$$\nabla^2 f(x, y) = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2}$$

Los puntos donde se localizan los máximos de pendiente en la función de intensidad corresponden a los cruces por cero (*zero-crossings*) de la segunda derivada. No obstante, la diferenciación de segundo orden amplifica drásticamente el ruido de alta frecuencia. Por este motivo, David Marr y Ellen Hildreth (1980) propusieron prefilar la imagen con un núcleo gaussiano antes de aplicar el operador de Laplace:

$$\nabla^2 (I * G_{\sigma}) = I * (\nabla^2 G_{\sigma})$$

El núcleo combinado resultante es la Laplaciana de Gaussiana (LoG), formulada como:

$$\text{LoG}_{\sigma}(x, y) = \nabla^2 G_{\sigma}(x, y) = \frac{1}{\pi \sigma^4} \left( \frac{x^2 + y^2}{2\sigma^2} - 1 \right) \exp\left( -\frac{x^2 + y^2}{2\sigma^2} \right)$$

Este filtro adopta el característico perfil de *"sombrero mexicano"* (*Mexican hat*). Asimismo, puede aproximarse de forma computacionalmente eficiente mediante la Diferencia de Gaussianas (DoG):

$$\text{DoG}(x, y) = G_{\sigma_1}(x, y) - G_{\sigma_2}(x, y) \approx (\sigma_1 - \sigma_2) \, \sigma \, \nabla^2 G_{\sigma}$$

\vspace{0.4cm}

### 6. El Detector de Bordes de Canny

John F. Canny formalizó en 1986 una formulación analítica de la detección de bordes a partir de tres criterios de optimalidad matemática:

\vspace{0.3cm}

1. **Baja Tasa de Error:** Debe detectar todas las aristas genuinas minimizando falsos positivos provocados por ruido y falsos negativos causados por contrastes débiles.
2. **Localización Exacta:** Los puntos detectados deben situarse lo más próximos posible al verdadero centro físico del borde.
3. **Respuesta Única:** No debe generar múltiples detecciones espurias adyacentes para una única transición física de borde (*aristas de un solo píxel de espesor*).

Para satisfacer estas condiciones de forma rigurosa, el algoritmo de Canny se ejecuta en cuatro fases secuenciales:

\vspace{0.3cm}

- **Fase 1: Suavizado Gaussiano:**
  La imagen de entrada se convoluciona con un filtro gaussiano de escala $\sigma$ para eliminar componentes de ruido estocástico de alta frecuencia:
  $$I_{\sigma} = I * G_{\sigma}$$

- **Fase 2: Cálculo del Gradiente:**
  Se aplican operadores diferenciales (habitualmente Sobel) para calcular las componentes ortogonales del gradiente $g_x$ y $g_y$. Se obtienen la magnitud $M(x, y)$ y la dirección $\theta(x, y)$, cuantizando este ángulo en cuatro orientaciones discretas principales: horizontal ($0^\circ$), diagonal principal ($45^\circ$), vertical ($90^\circ$) y diagonal secundaria ($135^\circ$).

- **Fase 3: Supresión de No Máximos (*Non-Maximum Suppression*, NMS):**
  Para garantizar la respuesta única y reducir el espesor del contorno a un solo píxel, se examina si la magnitud $M(x, y)$ es un máximo local respecto a sus dos vecinos situados a lo largo de la dirección ortogonal al borde $\theta(x, y)$:
  $$M_{\text{NMS}}(x, y) = \begin{cases} M(x, y) & \text{si } M(x, y) \ge M(x+d_x, y+d_y) \text{ y } M(x, y) \ge M(x-d_x, y-d_y) \\ 0 & \text{en caso contrario} \end{cases}$$
  Todos los píxeles que no superan a sus vecinos directos en la línea del gradiente se anulan a cero, produciendo crestas de arista perfectamente delgadas.

- **Fase 4: Umbralización con Histéresis y Conectividad (*Hysteresis Thresholding*):**
  Un único umbral global introduce aristas rotas si es demasiado alto o contornos ruidosos espurios si es demasiado bajo. Canny introduce dos umbrales complementarios, $T_{\text{alto}}$ y $T_{\text{bajo}}$ (habitualmente fijados en relación $T_{\text{alto}} / T_{\text{bajo}} \approx 2:1$ o $3:1$):
  - Los píxeles con magnitud $M_{\text{NMS}} \ge T_{\text{alto}}$ se declaran bordes firmes (*aristas fuertes*).
  - Los píxeles con $M_{\text{NMS}} < T_{\text{bajo}}$ se descartan definitivamente como ruido.
  - Los píxeles con $T_{\text{bajo}} \le M_{\text{NMS}} < T_{\text{alto}}$ (*aristas débiles*) solo se aceptan como bordes legítimos si se encuentran conectados topológicamente (mediante vecindad de 8) con algún píxel perteneciente a una arista fuerte.

\vspace{0.4cm}

### 7. Pirámides de Imágenes, Dominio de Fourier e Interpolación

Las operaciones espaciales anteriores trabajan a una única escala fija, pero las estructuras reales de una escena aparecen a tamaños muy distintos (Witkin, 1984; `2.3.Pyramids`, diapo. 4). El estudio multiescala conecta directamente la resolución espacial con el análisis en frecuencia.

\vspace{0.3cm}

#### Submuestreo, Aliasing y Pirámides Gaussianas

Si reducimos una imagen a la mitad descartando una de cada dos filas y columnas sin filtrar antes, las frecuencias espaciales superiores al límite de Nyquist ($f_s > 2 f_{\max}$) se pliegan y aparecen como frecuencias bajas espurias (*aliasing* y patrones de Moiré; `2.3.Pyramids`, diapos. 7-15). Para evitarlo, se aplica un filtro paso bajo gaussiano antes de cada diezmado por un factor de 2.

La **pirámide gaussiana** (Burt y Adelson, 1983) parte del nivel $G_0 = I$ (imagen original) y genera cada nivel siguiente suavizando y submuestreando a la mitad en cada eje. Por convención de la asignatura (`2.3.Pyramids`, diapo. 21), una pirámide gaussiana de $L$ niveles consta de $L+1$ imágenes ($G_0, G_1, \dots, G_L$), incluida la base original.

El almacenamiento total de la pirámide converge a una serie geométrica de razón $1/4$ (en cada nivel el área cae a la cuarta parte):

$$\sum_{k=0}^{\infty} \left(\frac{1}{4}\right)^k = \frac{1}{1 - 1/4} = \frac{4}{3} \approx 1.333$$

Es decir, almacenar toda la pirámide añade a lo sumo un 33 % de memoria sobre la imagen original (`2.3.Pyramids`, diapo. 22).

\vspace{0.3cm}

#### Pirámides Laplacianas y Reconstrucción Exacta

La pirámide gaussiana guarda versiones suavizadas, mientras que la **pirámide laplaciana** almacena las bandas de detalle (altas frecuencias) perdidas entre escalas consecutivas (`2.3.Pyramids`, diapos. 25-29). Si $\text{Expand}(G_{k+1})$ denota la operación de interpolación hasta el tamaño de $G_k$:

$$L_k = G_k - \text{Expand}(G_{k+1}), \quad k = 0, \dots, N-1, \qquad L_N = G_N$$

Cada nivel $L_k$ (salvo la cima $L_N$) equivale a restar a un nivel gaussiano una versión más suavizada de ese mismo nivel, funcionando como una diferencia de gaussianas paso banda. Sus valores se concentran cerca de cero, lo que permite comprimir la imagen reduciendo su entropía (de $7.57$ bpp a $1.58$ bpp con cuantización en Burt y Adelson, 1983; `2.3.Pyramids`, diapos. 33-36).

La reconstrucción inversa es exacta en aritmética entera si se aplica la misma operación $\text{Expand}$ usada al construirla, partiendo de la cima $G_N$:

$$G_k = L_k + \text{Expand}(G_{k+1})$$

Un detalle evaluable importante: incluso si no se aplica suavizado gaussiano antes de submuestrear la pirámide gaussiana, la reconstrucción a partir de la pirámide laplaciana sigue siendo exacta ($\text{RMSE} = 0.0$), porque al sumar se deshace exactamente lo restado (`Examen 24-25`, P20; `Examen 25-26`, P5). En cambio, a partir solo de una pirámide gaussiana sin la base $G_0$ es imposible reconstruir exactamente la imagen original (`Examen 23-24`, P12).

Entre las aplicaciones directas destacan el mezclado suave de imágenes (*image blending* ponderando las pirámides laplacianas $L_A$ y $L_B$ con la pirámide gaussiana de una máscara binaria $G_R$) y las **imágenes híbridas** (Oliva, Torralba y Schyns, 2006), donde las frecuencias altas dominan a corta distancia y las bajas a larga distancia (`2.3.Pyramids`, diapos. 31-37).

\vspace{0.3cm}

#### Análisis en el Dominio de Fourier

La Transformada de Fourier (FT) descompone una señal $f(x, y)$ en suma de sinusoides complejas sin pérdida de información (`2.3.Pyramids`, diapos. 40-44; Szeliski, 2022, §3.4). Para cada frecuencia $(u, v)$, $F(u, v) = R(u, v) + j I(u, v) = |F(u, v)| e^{j\varphi(u,v)}$ codifica:

- **Magnitud** $|F(u, v)| = \sqrt{R^2 + I^2}$: indica cuánta energía de esa frecuencia está presente. En un espectro centrado (`fftshift`), la componente central $(0, 0)$ es el término DC (brillo medio), las bajas frecuencias rodean el centro y las altas se alejan hacia los bordes. Las franjas espaciales generan pares simétricos de picos perpendiculares a la orientación de las franjas y a una distancia del centro proporcional a la frecuencia (`2.3.Pyramids`, diapos. 47-54).
- **Fase** $\varphi(u, v) = \operatorname{atan2}(I, R)$: codifica dónde se sitúan espacialmente las estructuras. Si se reconstruye una imagen conservando solo la fase (con magnitud normalizada a 1), los contornos siguen siendo reconocibles; si se conserva solo la magnitud con fase nula, la estructura espacial se destruye (`2.3.Pyramids`, diapos. 66-71).

El **Teorema de la Convolución** establece que la convolución en el dominio espacial equivale a la multiplicación punto a punto en el dominio de la frecuencia, y viceversa:

$$\mathcal{F}\{f * h\} = \mathcal{F}\{f\} \cdot \mathcal{F}\{h\}$$

Para implementar convolución lineal (y no circular periódica) mediante FFT sobre una imagen $H \times W$ y un filtro $M \times M$, se aplica *zero-padding* hasta tamaño mínimo $(H + M - 1) \times (W + M - 1)$ (`2.3.Pyramids`, diapo. 55). OpenCV (`cv2.filter2D`) cambia al algoritmo DFT cuando el kernel alcanza un tamaño de $\sim 11 \times 11$ o mayor (diapo. 44).

En frecuencia, la transformada de una gaussiana de desviación $\sigma$ es otra gaussiana con anchura inversamente proporcional a $\sigma$: un $\sigma$ espacial grande produce una gaussiana estrecha en frecuencia que atenúa con fuerza las altas frecuencias (sin eliminarlas nunca de golpe a cero, ni en teoría ni al truncar el kernel con una ventana rectangular cuya FT es una $\text{sinc}$). Por el contrario, un filtro de caja (*box filter*) es un pulso rectangular cuya FT es $\text{sinc}(u)\text{sinc}(v)$, con lóbulos secundarios que dejan pasar altas frecuencias residuales y causan artefactos (`2.3.Pyramids`, diapos. 58-64). Los operadores LoG y DoG restan dos filtros paso bajo de distinta anchura, por lo que actúan como **filtros paso banda** (`2.3.Pyramids`, diapo. 62).

\vspace{0.3cm}

#### Upsampling e Interpolación

Ampliar una imagen requiere estimar los valores entre muestras discretas mediante un filtro de reconstrucción $h$ (`2.3.Pyramids`, diapos. 74-81):

- **Vecino más cercano (*nearest neighbor*):** replica el píxel más próximo (kernel rectangular). Es rápido, pero genera efecto de bloques.
- **Interpolación lineal / bilineal:** combina los $2\times 2$ vecinos más próximos con un kernel triangular. Si se insertan ceros entre píxeles para duplicar tamaño, el kernel $3\times 3$ separable
  $$h_{\text{bilin}} = \begin{bmatrix} 1/4 & 1/2 & 1/4 \\ 1/2 & 1 & 1/2 \\ 1/4 & 1/2 & 1/4 \end{bmatrix} = \begin{bmatrix} 1/2 \\ 1 \\ 1/2 \end{bmatrix} \begin{bmatrix} 1/2 & 1 & 1/2 \end{bmatrix}$$
  implementa interpolación bilineal (nótese que sus coeficientes suman 4, no 1, porque tres de cada cuatro entradas insertadas valen cero; `2.3.Pyramids`, diapo. 81; `Examen 23-24`, P1).
- **Interpolación bicúbica:** utiliza los $4\times 4 = 16$ vecinos más cercanos mediante polinomios cúbicos, produciendo transiciones más suaves. La reconstrucción teórica ideal en frecuencia correspondería a la función $\text{sinc}$.
