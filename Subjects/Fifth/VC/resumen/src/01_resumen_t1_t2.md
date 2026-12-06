# Resumen: Temas 1 y 2

## Tema 1: Concepto, Disciplinas y Vertientes

La visión por computador (*Computer Vision*) es la rama de la inteligencia artificial (IA) dedicada a la interpretación automática de imágenes y vídeos para extraer significado a partir de píxeles. De forma general, persigue dos objetivos complementarios: recuperar propiedades **geométricas** del mundo tridimensional (forma, profundidad o posición) e inferir información **semántica** (reconocer objetos, personas, escenas o actividades), es decir, reconstruir la "historia" que hay detrás de una imagen.

**Problema inverso y disciplinas afines.** Conviene distinguir la visión por computador de campos cercanos con los que mantiene fronteras porosas:

- **Gráficos por computador** (*Computer Graphics*): resuelven el **problema directo** (*forward model*), esto es, la síntesis digital de una imagen 2D a partir de un modelo 3D (geometría, materiales, iluminación y cámara). La visión por computador aborda el **problema inverso**: el análisis, inferir estructura 3D, propiedades físicas y semántica a partir de imágenes 2D.
- **Procesamiento de imágenes** (*Image Processing*): realiza operaciones de bajo nivel sobre las matrices de píxeles (filtrado, reducción de ruido o realce).
- **Visión artificial industrial** (*Machine Vision*): designa el uso de estas técnicas en entornos industriales para inspección automática, detección de defectos o control de procesos.

**Niveles de procesado (Gonzalez y Woods, 2018).** Aunque distintos autores proponen clasificaciones propias, una taxonomía operativa organiza las tareas según el tipo de entrada y salida al alejarse progresivamente de los píxeles:

- **Bajo nivel:** tanto la entrada como la salida son imágenes (filtrado, extracción de bordes, reducción de ruido y mejora de contraste).
- **Nivel medio:** la entrada sigue siendo una imagen, pero la salida son atributos estructurados extraídos de ella (esquinas, regiones, segmentación o seguimiento, *tracking*).
- **Alto nivel:** interpreta el conjunto de objetos reconocidos y realiza razonamiento 3D y funciones cognitivas (reconocimiento, estimación de pose y navegación).

**Por qué es difícil.** Para un ser humano ver resulta inmediato, de forma parecida a los procesos rápidos y automáticos frente al razonamiento deliberado (aunque la propia percepción humana falla ante ilusiones ópticas). Para un computador, en cambio, existe un **salto semántico** (*semantic gap*): la máquina no percibe objetos de manera holística, sino una matriz numérica (por ejemplo, $800 \times 600 \times 3$ canales con valores en $[0, 255]$). Salvar esa distancia resulta complejo por varios factores:

- **Pérdida de profundidad ($3\text{D} \to 2\text{D}$) y ambigüedad de escala:** una misma proyección 2D es compatible con múltiples escenas 3D, de modo que hacen falta claves visuales (perspectiva lineal y aérea, oclusión, gradiente de textura, sombreado, sombras proyectadas y agrupamiento) y conocimiento previo sobre el mundo.
- **Variabilidad fotométrica ($f = i \cdot r$):** la intensidad registrada varía según la iluminación de la escena y la reflectancia de las superficies.
- **Punto de vista y deformación:** al mover la cámara cambian prácticamente todos los valores de la matriz, y los objetos no rígidos cambian de postura.
- **Oclusiones, fondo complejo (*clutter*) y variabilidad intraclase:** un objeto puede aparecer parcialmente tapado, rodeado de un entorno recargado o adoptar formas y colores muy distintos dentro de la misma categoría (como distintas razas de gatos o diseños de sillas).
- **Movimiento y contexto:** interpretar una instantánea puede requerir inferir movimiento, leyes físicas o contexto social.

**Dos vertientes metodológicas (vistas en clase).** A lo largo de la asignatura se combinan dos grandes familias de métodos:

- **Geométrica:** modela la formación de vistas mediante **proyección perspectiva**, **coordenadas homogéneas** y **homografías**. Una homografía es una matriz $H$ de $3\times 3$ invertible ($\det(H)\neq 0$) con **8 grados de libertad (GDL)** que relaciona vistas de una misma superficie plana o imágenes tomadas por una cámara que solo rota sin traslación. A partir de correspondencias entre múltiples vistas operan **SfM** (*Structure from Motion*, estructura a partir del movimiento; capaz de reconstruir ciudades como Dubrovnik a partir de unas $40\,000$ imágenes) y **Bundle Adjustment** (ajuste de haces), a veces combinado con **MVS** (*Multiview Stereo*, estéreo multivista), empleando **RANSAC** (*Random Sample Consensus*, consenso de muestra aleatoria) para descartar emparejamientos erróneos.
- **De aprendizaje (*data-driven*):** frente al esquema clásico en dos pasos (características diseñadas a mano más un clasificador), el aprendizaje profundo (*deep learning*) aprende representaciones jerárquicas de extremo a extremo. Incluye el aprendizaje **supervisado** (con etiquetas, cajas delimitadoras o *bounding boxes*, y máscaras), **autosupervisado** (*self-supervised*, por ejemplo entrenando con secuencias de vídeo) y el **ajuste fino supervisado** (*supervised fine-tuning*). Se apoya en grandes conjuntos de datos, como **ImageNet**.

**Hitos y limitaciones actuales.** La disciplina arranca simbólicamente con el proyecto de verano de **1966** en el **MIT** (*Massachusetts Institute of Technology*), donde Marvin Minsky propuso a Gerald Jay Sussman conectar una cámara a un ordenador para describir lo que veía. Tras los primeros trabajos en bordes y flujo óptico (años 70) y el análisis matemático de superficies (años 80), destacan el detector de bordes de **Canny (1986)**, los descriptores locales **SIFT** (*Scale-Invariant Feature Transform*, transformada de características invariante a escala) (**2004**) y **HOG** (*Histogram of Oriented Gradients*, histograma de gradientes orientados) (**2005**), la irrupción de las redes convolucionales profundas con **AlexNet (2012)** y, posteriormente, los **modelos de difusión** y modelos multimodales de visión y lenguaje. Aun así, los sistemas actuales conservan limitaciones importantes: rinden mucho mejor en tareas concretas que en problemas abiertos, actúan como cajas negras dependientes de sesgos en los datos de entrenamiento, consumen grandes volúmenes de datos y energía, carecen de anclaje semántico sólido (vulnerables a perturbaciones adversarias) y no disponen de un modelo físico consistente ni de sentido común sobre el mundo.

> **Para el examen**
>
> - Una **homografía** NO tiene 9 grados de libertad: al estar definida en coordenadas homogéneas salvo un factor de escala, tiene **8 GDL**. Su determinante es distinto de cero ($\det(H)\neq 0$) y relaciona imágenes de una misma superficie plana o de una cámara que **solo rota**; si hay traslación sobre una escena 3D no plana, no basta una homografía (`Examen 23-24`, P7; `Examen 24-25`, P6; `Examen 25-26`, P2).
> - Se estima con **4 correspondencias de puntos** (4 puntos en cada imagen aportan 8 ecuaciones para 8 incógnitas). **No conserva el paralelismo** ni las proporciones: solo garantiza que las rectas siguen siendo rectas (`Examen 24-25`, P6).
> - Una **transformación afín** tiene última fila $[0, 0, 1]$, modela la traslación en las dos primeras filas de la **tercera columna** y tiene **6 GDL** (`Examen 25-26`, P2).

\vspace{0.4cm}

## Tema 2: Representación, Filtrado, Bordes, Fourier y Pirámides

### Representación y normalización de color

**Modelo radiométrico e imagen digital.** Físicamente, la formación de una imagen combina la iluminación de la escena, la reflexión en las superficies y la respuesta del sensor. En el **modelo radiométrico**, la intensidad observada en cada punto es el producto de la iluminación incidente $i(x,y)$ y la reflectancia $r(x,y)$ de la superficie:

$$f(x, y) = i(x, y) \cdot r(x, y).$$

Computacionalmente, una imagen en escala de grises se modela como una función $f: \mathbb{R}^2 \to \mathbb{R}$, pero su versión digital está discretizada mediante **muestreo** (en una rejilla regular de píxeles) y **cuantización** (habitualmente en $8$ bits por píxel, con $2^8 = 256$ niveles enteros en $[0, 255]$, donde $0$ es negro y $255$ es blanco). Por convención, el origen $(0, 0)$ está en la esquina superior izquierda, con $x$ creciendo hacia la derecha e $y$ hacia abajo, por lo que en NumPy se indexa como `im[y, x]`.

**Color, patrón de Bayer y paso a gris.** En el espacio **RGB** (*Red, Green, Blue*, rojo, verde y azul), cada píxel almacena tres valores, formando un *array* de tamaño $H \times W \times 3$ (alto $\times$ ancho $\times$ canales). En lugar de usar tres sensores separados, las cámaras digitales convencionales de **1 CCD** (*Charge-Coupled Device*, dispositivo de carga acoplada) o CMOS (*Complementary Metal-Oxide-Semiconductor*, semiconductor complementario de óxido metálico) emplean un único sensor cubierto por un **patrón de Bayer** (bloques $2\times 2$ en disposición `RGGB`, rojo-verde-verde-azul: $50\,\text{\%}$ de celdas verdes, $25\,\text{\%}$ rojas y $25\,\text{\%}$ azules, priorizando el verde porque el ojo humano es muy sensible a la luminancia). Como cada fotosito mide un solo canal, los otros dos se estiman por interpolación cromática (*demosaicing*). Para convertir de RGB a escala de grises se utiliza una media ponderada con mayor peso al verde:

$$Y = 0.299 R + 0.587 G + 0.114 B$$

(pesos que usa OpenCV en `cvtColor`; no vienen en las diapositivas).

**Coma flotante, visualización y normalización.** En Python, `cv2.imread()` devuelve enteros sin signo de 8 bits (`uint8`, en $[0, 255]$) con orden de canales **BGR** (*Blue, Green, Red*, azul, verde y rojo), que conviene reordenar a RGB con `cv2.cvtColor`. Antes de filtrar o derivar se debe convertir a coma flotante (`float64`), porque las respuestas intermedias pueden ser negativas o superar $255$; si se deja `uint8` con `ddepth=-1`, OpenCV satura la salida al intervalo $[0, 255]$. Al visualizar, Matplotlib escala automáticamente al mínimo y máximo en imágenes 2D en gris, pero en imágenes RGB en coma flotante exige valores en $[0, 1]$.

Para escalar una imagen RGB a $[0, 1]$ **conservando el tono y la relación entre canales**, hay que escalar los tres canales **conjuntamente** con mínimo global $0$ y máximo global $255$, es decir, $I / 255$. Si se normaliza cada canal por separado según su propio mínimo y máximo (o su media y desviación), se modifica la proporción entre $R$, $G$ y $B$ y se alteran los colores.

> **Para el examen**
>
> - Escalar RGB a $[0, 1]$ conservando el tono exige escalar los 3 canales **conjuntamente** con mínimo global $0$ y máximo global $255$ ($I / 255$); escalar cada canal por su propio mínimo/máximo o media/desviación altera los colores (`Examen 24-25`, P3).
> - Procesar en `float64` antes de filtrar o derivar: en `uint8` con `ddepth=-1`, OpenCV recorta negativos y valores mayores que $255$.

### Correlación frente a Convolución y Separabilidad

**Por qué vecindarios locales y filtros lineales.** En imágenes naturales los píxeles cercanos presentan una fuerte dependencia estadística (si se reordenan al azar los mismos píxeles de una cebra, la estructura desaparece por completo). El **filtrado local** sustituye cada píxel por una combinación de su vecindario. Cuando esa combinación es una suma ponderada por una matriz de pesos llamada ***kernel*** (o máscara/filtro), se habla de **filtrado lineal**, porque el operador $L$ satisface la propiedad de linealidad (aditividad y homogeneidad): $L(a f + b g) = a L(f) + b L(g)$. Suelen usarse *kernels* de tamaño **impar** ($3\times 3$, $5\times 5$) para disponer de un centro bien definido y evitar desplazamientos.

**Correlación cruzada frente a convolución.** Ambas operaciones recorren la imagen $F$ calculando un producto escalar entre un *kernel* $H$ de tamaño $(2k+1)\times(2k+1)$ y el vecindario local, pero difieren en la orientación del *kernel*:

- **Correlación cruzada ($I \otimes h$):** desliza el *kernel* tal cual, sin voltearlo:
  $$G(i, j) = \sum_{u=-k}^{k} \sum_{v=-k}^{k} H(u, v)\, F(i+u, j+v).$$
  Sirve de forma natural para medir similitud con una plantilla (*template matching*). Como muestra el intercambio entre un *kernel* $3\times 3$ y una imagen impulso, **no** es conmutativa ($f \otimes h \neq h \otimes f$) ni asociativa. En OpenCV, `cv2.filter2D` aplica correlación cruzada.
- **Convolución ($I * h$):** voltea el *kernel* $180^\circ$ en ambos ejes (arriba-abajo e izquierda-derecha) antes de multiplicar:
  $$G(i, j) = \sum_{u=-k}^{k} \sum_{v=-k}^{k} H(u, v)\, F(i-u, j-v).$$
  En OpenCV se obtiene pasando `cv2.flip(fil, -1)` a `filter2D`, mientras que `scipy.signal.convolve2d` sí invierte el *kernel*. Al convolucionar una señal impulso (un $1$ rodeado de ceros) con un *kernel*, se recupera exactamente el propio *kernel* (el impulso es el elemento identidad), mientras que la correlación devuelve el *kernel* girado $180^\circ$. Además, rotar $180^\circ$ la salida de una correlación en general **no** coincide con la convolución.

Si el *kernel* es simétrico frente a una rotación de $180^\circ$ (como una gaussiana, un *box filter* o un laplaciano), correlación y convolución dan el mismo resultado. En cambio, al aplicar un operador de derivada **antisimétrico impar** como $\partial G/\partial x$, correlación y convolución devuelven la **misma magnitud** y **signo opuesto**.

**Propiedades algebraicas, bordes y ejemplo con *stride* 2.** La convolución es **conmutativa** ($f * h = h * f$), **asociativa** ($(f * h) * k = f * (h * k)$), **distributiva** ($f * (h_1 + h_2) = f * h_1 + f * h_2$) y **equivariante a traslación** ($L(\text{shift}(f)) = \text{shift}(L(f))$), pero **no es equivariante a rotación general ni a escalado**.

La **asociatividad** permite precomponer varios filtros en uno solo ($K = K_1 * K_2$, como la derivada analítica de una gaussiana). Aunque fusionar dos filtros $3\times 3$ en un $5\times 5$ no reduce las multiplicaciones por píxel ($25$ frente a $9+9=18$), sí reduce pasadas y accesos a memoria. Si $M_1$ es $7\times 7$ y $M_2$ es $3\times 3$, el filtro compuesto $M_1 * M_2$ mide $(7 + 3 - 1) \times (7 + 3 - 1) = 9\times 9$; en general, aplicar $k$ veces un *kernel* de tamaño $N$ da un tamaño equivalente $N + (k - 1)(N - 1)$ (tres pasadas de un $9\times 9$ producen $9 + 2\cdot 8 = 25\times 25$).

Según el tamaño de salida, se distinguen tres modos: `full` (todos los solapamientos), `same` (mismo tamaño que la entrada mediante *padding*) y `valid` (solo solapamiento completo, sin *padding*). En los bordes, OpenCV ofrece `BORDER_CONSTANT` (incluye *zero padding*, relleno con ceros), `BORDER_REPLICATE`, `BORDER_REFLECT`, `BORDER_REFLECT_101` (por defecto, sin repetir el borde) y `BORDER_WRAP`.

Para ilustrar la diferencia operativa con paso (*stride*) $2$, considérese una imagen $5\times 5$ de filas $[0\,1\,1\,2\,1]$, $[2\,3\,3\,3\,1]$, $[5\,5\,5\,5\,1]$, $[6\,6\,6\,6\,1]$, $[6\,6\,6\,6\,6]$ y el núcleo $[-1\,-2\,-1;\ 0\,0\,0;\ 1\,2\,1]$, sin *padding* y con *stride* $2$. El tamaño de salida es $\lfloor (5-3)/2 \rfloor + 1 = 2$, es decir, $2\times 2$:

| Operación | Núcleo aplicado | Resultado $2\times 2$ | Detalle del primer elemento |
|---|---|---|---|
| Correlación (sin girar) | $[-1\,-2\,-1;\ 0\,0\,0;\ 1\,2\,1]$ | $\begin{bmatrix} 17 & 10 \\ 4 & 8 \end{bmatrix}$ | $(-1\cdot 0 - 2\cdot 1 - 1\cdot 1) + (1\cdot 5 + 2\cdot 5 + 1\cdot 5) = 17$ |
| Convolución (girado $180^\circ$) | $[1\,2\,1;\ 0\,0\,0;\ -1\,-2\,-1]$ | $\begin{bmatrix} -17 & -10 \\ -4 & -8 \end{bmatrix}$ | $(1\cdot 0 + 2\cdot 1 + 1\cdot 1) + (-1\cdot 5 - 2\cdot 5 - 1\cdot 5) = -17$ |

Solo cambia el signo porque este núcleo es antisimétrico.

**Separabilidad y descomposición SVD.** Por asociatividad, si un *kernel* $M\times M$ se factoriza como producto exterior de dos vectores 1D ($u v^T$), la convolución 2D se reemplaza por dos convoluciones 1D consecutivas (una por filas y otra por columnas). Esto ocurre **si y solo si el rango matricial del *kernel* es 1** (todas las filas no nulas son múltiplos entre sí, y lo mismo las columnas). Para una imagen $n\times n$, el coste baja de $O(n^2 M^2)$ a $O(2 n^2 M)$ (de $O(M^2)$ a $O(2M)$ por píxel): por ejemplo, en una imagen de $512\times 512$ con filtro $11\times 11$, se pasa de $512^2 \cdot 11^2 \approx 32\text{M}$ de multiplicaciones a $2 \cdot 512^2 \cdot 11 \approx 6\text{M}$.

El **filtro gaussiano**, el ***box filter***, el operador de **Sobel** y el *kernel* bilineal $[1/2, 1, 1/2]^T [1/2, 1, 1/2]$ son directamente separables. En cambio, el **Laplaciano** $3\times 3$ $[0\,1\,0;\ 1\,-4\,1;\ 0\,1\,0]$ tiene rango 2 (rango $> 1$; las filas primera y tercera son iguales) y no es producto único, sino suma de dos filtros separables. No obstante, toda matriz admite una **descomposición SVD** (*Singular Value Decomposition*, descomposición en valores singulares) como suma de productos externos de rango 1 (exacta con todas las componentes o aproximada conservando las principales).

> **Para el examen**
>
> - La convolución es **conmutativa, asociativa, distributiva y equivariante a traslación**, pero **no** equivariante a rotación general ni a escalado (`Examen 24-25`, P13).
> - La asociatividad permite precomponer filtros ($K = K_1 * K_2$, como la derivada analítica de una gaussiana; `Examen 23-24`, P3). Si $M_1$ es $7\times 7$ y $M_2$ es $3\times 3$, $M_1 * M_2$ mide $(7+3-1)\times(7+3-1) = 9\times 9$.
> - Convolución a mano con *stride* $2$ (`Examen 25-26`, P14): imagen $5\times 5$ de filas $[0\,1\,1\,2\,1]$, $[2\,3\,3\,3\,1]$, $[5\,5\,5\,5\,1]$, $[6\,6\,6\,6\,1]$, $[6\,6\,6\,6\,6]$ y núcleo $[-1\,-2\,-1;\ 0\,0\,0;\ 1\,2\,1]$, sin *padding* y *stride* $2$ $\to$ salida $\lfloor (5-3)/2 \rfloor + 1 = 2$ ($2\times 2$). La convolución da $[-17\ -10;\ -4\ -8]$ y la correlación $[17\ 10;\ 4\ 8]$.
> - Con $\partial G/\partial x$ (antisimétrico impar), correlación y convolución tienen la **misma magnitud** y **signo opuesto**.
> - Un *kernel* $M\times M$ es directamente separable ($u v^T$) si y solo si su **rango matricial es 1** (`Examen 24-25`, P5); reduce el coste de $O(M^2)$ a $O(2M)$ por píxel. El Laplaciano $3\times 3$ tiene rango $> 1$ (suma de dos filtros separables, no producto único; `Examen 25-26`, P16).

### Suavizado Gaussiano, Suma de Varianzas y Discretización

**Suavizado lineal: filtro de caja frente a filtro gaussiano.** Para atenuar variaciones rápidas y ruido aditivo gaussiano se emplean filtros paso bajo cuyos coeficientes son todos no negativos y **suman 1** (para mantener el brillo medio). El ***box filter*** (filtro de caja o de medias, p. ej. una matriz $3\times 3$ de unos multiplicada por $1/9$) pondera igual todo el vecindario, pero su corte abrupto en los bordes genera artefactos con aspecto de malla. El **filtro gaussiano** es isotrópico (circularmente simétrico) y asigna mayor peso al centro que a los píxeles lejanos según la desviación típica $\sigma$, que controla la escala o anchura del suavizado (en `cv2.getGaussianKernel`, si $\sigma \le 0$, OpenCV lo calcula desde `ksize`). Su respuesta en frecuencia también es gaussiana, por lo que suaviza de forma más limpia.

**Discretización a $\ge 3\sigma$ y aproximación binomial.** Partiendo de $f(x, \sigma) = c\, e^{-x^2/(2\sigma^2)}$, se omite inicialmente la constante $c$ y se divide el *kernel* discreto por la suma de sus muestras para que sume $1$. Como más del $99\,\text{\%}$ (aprox. $99.73\,\text{\%}$) de la masa de una gaussiana está dentro de $\mu \pm 3\sigma$, se elige un radio entero $k = \lceil 3\sigma \rceil$ y tamaño $T = 2k + 1$ (si $\sigma = 1$, $k = 3$ y $T = 7$). De forma inversa, fijado $T$, resulta $k = (T - 1)/2$ y, por convención de truncamiento en $3\sigma$, $\sigma = (T - 1)/6$ (relación dependiente de este criterio de truncamiento, no universal). Otra opción son los **filtros binomiales**, obtenidos al convolucionar $[1, 1]/2$ consigo mismo (filas impares del triángulo de Pascal: $[1, 2, 1]/4$ para $\sigma \approx 0.7$, o $[1, 4, 6, 4, 1]/16$ para $\sigma = 1$).

**Composición de gaussianas y suma de varianzas.** La gaussiana es cerrada bajo convolución: la convolución de dos gaussianas es otra gaussiana cuya varianza es la suma de ambas varianzas:

$$G_{\sigma_1} * G_{\sigma_2} = G_{\sqrt{\sigma_1^2 + \sigma_2^2}}.$$

Por tanto, suavizar $N$ veces consecutivas con una gaussiana de anchura $\sigma$ equivale a una sola convolución con $\sigma_{\text{eq}} = \sigma\sqrt{N}$. Las diapositivas y exámenes recogen tres ejemplos directos de esta relación:

- Aplicar $N = 3$ veces una gaussiana $\sigma$ equivale a $\sigma_{\text{eq}} = \sigma\sqrt{3}$.
- Con un *kernel* $9\times 9$ ($k = 4 \implies \sigma = 4/3 \approx 1.333$) aplicado $3$ veces: la convolución discreta exacta mide $9 + 2\cdot 8 = 25\times 25$, mientras que por composición gaussiana $\sigma_{\text{eq}} = 1.333\sqrt{3} \approx 2.31 \implies 3\sigma_{\text{eq}} \approx 6.93 \implies k = \lceil 6.93 \rceil = 7 \implies T = 15\times 15$.
- Con un *kernel* $5\times 5$ ($k = 2 \implies 3\sigma = 2 \implies \sigma = 2/3$) aplicado $10$ veces: $\sigma_{\text{eq}} = (2/3)\sqrt{10} \approx 2.11 \implies 3\sigma_{\text{eq}} \approx 6.32 \implies k = \lceil 6.32 \rceil = 7 \implies T = 15\times 15$.

**Filtro de mediana, umbralización de Otsu y ecualización.** Frente al ruido aditivo gaussiano las fluctuaciones se compensan al promediar, pero frente al **ruido impulso** (*sal y pimienta*, píxeles aislados muy claros u oscuros) el promedio arrastra los valores extremos y degrada los bordes. El **filtro de mediana** es **no lineal**: ordena las intensidades del vecindario $n\times n$ y sustituye el píxel central por la mediana, sin inventar valores nuevos, Es óptimo frente al ruido impulso (*sal y pimienta*) y conserva los bordes.

El **umbralizado** (*thresholding*) convierte la imagen en binaria comparando cada píxel con un umbral $T$; es también una operación **no lineal** de tipo *if-else*. Para elegir ese umbral automáticamente a partir del histograma de niveles de gris, el método de **Otsu (1979)** recorre los umbrales posibles buscando el $T^*$ que **maximiza la varianza entre clases** $\sigma_B^2(T)$, lo que equivale exactamente a **minimizar la varianza intraclase** ponderada $\sigma_W^2(T)$ (en una imagen $4\times 4$ con $T = 100$ se obtienen $7$ píxeles de fondo, $9$ de primer plano y $\sigma_W^2 = 361.9208$; además puede extenderse a múltiples umbrales con *Multi-Otsu*). Por su parte, la **ecualización del histograma** mejora el contraste global redistribuyendo las intensidades mediante la distribución acumulada de intensidades (**CDF**, *Cumulative Distribution Function*, función de distribución acumulada): $s = 255 \cdot \text{CDF}(r)$.

> **Para el examen**
>
> - Composición de gaussianas: suavizar $N$ veces con $\sigma$ equivale a una sola gaussiana de $\sigma_{\text{eq}} = \sigma\sqrt{N}$ (`Examen 23-24`, P17: $N = 3 \implies \sigma\sqrt{3}$).
> - Discretización a $\ge 3\sigma$: un *kernel* $5\times 5$ ($k=2$) cubre $3\sigma = 2 \implies \sigma = 2/3$. Aplicado $10$ veces: $\sigma_{\text{eq}} = (2/3)\sqrt{10} \approx 2.11 \implies 3\sigma_{\text{eq}} \approx 6.32 \implies k = \lceil 6.32 \rceil = 7 \implies T = 15\times 15$ (`Examen 25-26`, P20).
> - Otsu (1979) busca el umbral $T^*$ que **maximiza la varianza entre clases** $\sigma_B^2(T)$, equivalentemente **minimiza la varianza intraclase** $\sigma_W^2(T)$.

### Gradientes, LoG y Detector de Canny

**Derivadas direccionales y gradiente.** Un **borde** es un cambio abrupto de intensidad (por discontinuidad en iluminación, reflectancia, profundidad u orientación de la superficie), y un **contorno** es una curva cerrada de puntos de borde. En frecuencia, los bordes corresponden a **altas frecuencias** espaciales. En imágenes discretas, la derivada se aproxima por diferencias finitas: las diferencias hacia delante ($[1, -1]$) o hacia atrás introducen un desplazamiento de medio píxel, que se evita usando **diferencias centrales** simétricas $\frac{1}{2}[1, 0, -1]$ (equivalentes a $\frac{1}{2}[1, 1] * [1, -1]$).

Las dos derivadas parciales forman el **gradiente** $\nabla I = (I_x, I_y) = (\partial I/\partial x, \partial I/\partial y)$: $\partial I/\partial x$ detecta **bordes verticales** (variaciones horizontales) y $\partial I/\partial y$ detecta **bordes horizontales** (variaciones verticales). El vector gradiente apunta hacia el máximo incremento de intensidad, con magnitud y dirección:

$$\|\nabla I\| = \sqrt{I_x^2 + I_y^2} \ge 0, \qquad \theta = \operatorname{atan2}(I_y, I_x).$$

La magnitud **nunca es negativa** y vale $\sim 0$ en regiones planas. Se prefiere `atan2(I_y, I_x)` frente a `atan(I_y / I_x)` porque distingue los signos individuales y cubre los $360^\circ$ sin ambigüedad de $180^\circ$ (por ejemplo, con $G_x = 70, G_y = 64$ se obtiene $\|\nabla I\| \approx 94.847$ y $\theta \approx 42^\circ$; con $G_x = 64, G_y = -64$, $\theta = -45^\circ$).

**Suavizado previo y operadores de derivada.** Como derivar amplifica el ruido, primero se suaviza la imagen con una gaussiana $G$ y luego se deriva. Por asociatividad, derivar tras suavizar equivale a convolucionar directamente con la derivada del filtro: $\frac{\partial}{\partial x}(I * G) = I * \frac{\partial G}{\partial x}$. Aprovechando la separabilidad ($G(x,y) = G(x)G(y)$), esta derivada deriva en una dirección y suaviza en la perpendicular ($\partial G/\partial x = G'(x)G(y)$). Esta misma idea siguen **Prewitt** (suavizado $[1, 1, 1]/3$ con $[-1, 0, 1]/2$), **Sobel** (suavizado binomial $[1, 2, 1]$ con $[-1, 0, 1]$, omitiendo a menudo el factor $1/8$ porque solo reescala valores; tamaños $5\times 5$ o $7\times 7$ se construyen recursivamente convolucionando con $[1, 2, 1]$, como en `cv2.getDerivKernels`) y **Scharr**.

**Suavizado frente a LoG (*Laplacian of Gaussian*, laplaciana de la gaussiana) y *sharpening*.** Los coeficientes permiten identificar la función de un *kernel*:

- **Suavizado:** todos los pesos son $\ge 0$ y **suman 1** para preservar intensidades constantes. Un perfil de campana positiva centrado en $0$ cuya suma sea $> 1$ y con cúspide angulosa no es un filtro gaussiano normalizado.
- **Operador derivado (Sobel, LoG):** sus coeficientes **suman 0**, porque la derivada de una constante es nula.
- **Realce (*sharpening*):** la técnica de ***unsharp masking*** resta a la imagen su versión suavizada para extraer el detalle de alta frecuencia y lo suma escalado por $\alpha$: $I_{\text{output}} = I + \alpha(I - I_{\text{smoothed}}) = I * ((1+\alpha)e - \alpha H)$ (si $\alpha$ es muy alto o se aplica repetidamente, satura la imagen). Con el Laplaciano ($I_{\text{output}} = I - \nabla^2 I$, es decir, $\delta - \nabla^2$), el *kernel* tiene **centro positivo dominante** rodeado de valores negativos y **suma 1**.

**Segunda derivada: LoG y DoG.** Mientras la primera derivada localiza bordes en máximos y mínimos, la segunda derivada los localiza mediante **cruces por cero** (*zero-crossings*, base del detector de Marr-Hildreth, 1980). Sumando las dos segundas derivadas puras sobre la imagen suavizada (traza de la Hessiana) se obtiene la **LoG** (*Laplacian of Gaussian*, laplaciana de la gaussiana), un filtro isotrópico en forma de "sombrero mexicano invertido". Aunque el Laplaciano $3\times 3$ no es separable directamente, la LoG se calcula como suma de dos términos separables ($G_{xx}(x)G(y) + G(x)G_{yy}(y)$, es decir, cuatro convoluciones 1D: para $7\times 7$ son $4\cdot 7 = 28$ multiplicaciones por píxel frente a $49$ del 2D directo). Como la amplitud de las derivadas decrece al aumentar $\sigma$, una derivada de orden $n$ se normaliza multiplicando por $\sigma^n$: la LoG normalizada por escala es $L = \sigma^2 (G_{xx} + G_{yy})$. Además, puede aproximarse sin derivadas segundas restando dos gaussianas (**DoG**, *Difference of Gaussians*, diferencia de gaussianas):

$$\text{DoG} = G(x, y, k\sigma) - G(x, y, \sigma) \approx (k - 1)\sigma^2 \nabla^2 G = (k - 1)L.$$

En cuanto a la escala, un $\sigma$ pequeño detecta detalles finos, mientras que un $\sigma$ grande suprime texturas y resalta bordes de gran escala.

**Detector de Canny (1986).** El gradiente bruto genera bandas gruesas alrededor de los bordes. Canny diseña un sistema óptimo según tres criterios (**baja tasa de error**, **localización exacta** y **respuesta única**) en varias etapas:

1. **Suavizado gaussiano y gradiente:** suaviza con parámetro $\sigma$ y calcula magnitud $\|\nabla I\|$ y orientación $\theta = \operatorname{atan2}(I_y, I_x)$.
2. **Supresión de no máximos (NMS, *Non-Maximum Suppression*):** cuantiza la orientación del gradiente (perpendicular al borde, típicamente a $0^\circ, 45^\circ, 90^\circ, 135^\circ$) y compara cada píxel con sus dos vecinos en esa dirección; solo se conserva si es máximo local, dejando aristas de **1 píxel de grosor**.
3. **Umbralizado con histéresis:** usa dos umbrales, $T_{\text{alto}}$ y $T_{\text{bajo}}$. Si la respuesta $R > T_{\text{alto}}$ es borde fuerte y se conserva; si $R < T_{\text{bajo}}$ se descarta; si $T_{\text{bajo}} \le R \le T_{\text{alto}}$ (borde débil) solo sobrevive si conecta (habitualmente en vecindad 8) con algún borde fuerte.

Canny es un sistema **no lineal** precisamente por la NMS y la histéresis. Al ajustar sus parámetros, **reducir $T_{\text{bajo}}$** (con $T_{\text{alto}}$ fijo) permite enlazar más píxeles débiles y produce bordes **más continuos**; **aumentar $\sigma$** introduce más suavizado y produce bordes **más gruesos** (no más finos).

> **Para el examen**
>
> - $\partial I / \partial x$ detecta **bordes verticales**; $\partial I / \partial y$ detecta **bordes horizontales**. La magnitud $\|\nabla I\| = \sqrt{I_x^2 + I_y^2} \ge 0$ **nunca es negativa** y vale $\sim 0$ en regiones planas (`Examen 24-25`, P8).
> - Identificación de *kernels*: suavizado (pesos $\ge 0$, suma $1$), operador derivado como Sobel o LoG (suma $0$), *sharpening* $\delta - \nabla^2$ (centro positivo dominante, suma $1$; `Examen 23-24`, P5). Una campana positiva centrada en $0$ con suma $> 1$ y cúspide angulosa tampoco es un Gaussiano normalizado (`Examen 24-25`, P14).
> - Canny (1986) es un sistema **no lineal** por la **NMS** (a lo largo del gradiente, perpendicular al borde, deja aristas de **1 píxel de grosor**) y la **histéresis** con $T_{\text{alto}}$ y $T_{\text{bajo}}$ (`Examen 23-24`, P18; `Examen 24-25`, P16; `Examen 25-26`, P19). Reducir $T_{\text{bajo}}$ da bordes **más continuos**; aumentar $\sigma$ da bordes **más gruesos** (no más finos).

### Pirámides, Dominio de Fourier e Interpolación

**Nyquist y *aliasing*.** Ninguna escala única es categóricamente correcta para analizar una escena (Witkin, 1984). Si se reduce una imagen a la mitad descartando una de cada dos filas y columnas sin filtrar antes, las frecuencias demasiado altas para la nueva rejilla se vuelven indistinguibles de frecuencias bajas falsas (*alias*). Este efecto es el ***aliasing*** y produce **patrones de Moiré**, texturas que se desintegran en tableros de ajedrez o, en vídeo, ruedas girando al revés (*wagon-wheel effect*) y aspas de helicóptero aparentemente quietas. El teorema de **Nyquist** exige una frecuencia de muestreo $f_s > 2 f_{\max}$ (**$> 2$ muestras por ciclo**; en imagen digital, la frecuencia máxima representable es $f_x = 0.5$ ciclos/píxel, un ciclo cada $2$ píxeles). Para evitarlo sin cambiar el sensor, se aplica un **prefiltrado paso bajo** (suavizado gaussiano) antes de submuestrear, de modo que un tablero muy pequeño converge a un gris medio uniforme.

**Pirámide gaussiana y pirámide laplaciana (Burt y Adelson, 1983).** La **pirámide gaussiana** parte de la imagen original como nivel $0$ ($G_0$) y repite "suavizado gaussiano y submuestreo $\times 2$" (`cv2.pyrDown`). Por convención del curso, una pirámide de **$L$ niveles contiene $L + 1$ imágenes**. Como cada nivel ocupa $1/4$ del anterior, el almacenamiento total converge a $1 + 1/4 + 1/16 + \dots = 4/3$ del tamaño original (como mucho un $33\,\text{\%}$ adicional). Sin conservar $G_0$ y sin la pirámide laplaciana **no** es posible reconstruir la imagen original.

La **pirámide laplaciana** guarda la cima $G_L$ y, en cada nivel inferior, la diferencia entre el nivel gaussiano y la versión expandida del nivel siguiente (una resta entre la imagen y una versión más suavizada de sí misma, conservando altas frecuencias):

$$L_k = G_k - \operatorname{Expand}(G_{k+1}).$$

En la reconstrucción inversa se parte de $G_L$ y se repite $G_k = \operatorname{Expand}(G_{k+1}) + L_k$ hasta recuperar $G_0$. Esta reconstrucción es **exacta ($\text{RMSE} = 0.0$)** (donde **RMSE** es *Root Mean Square Error*, raíz del error cuadrático medio) **siempre que coincida exactamente el operador $\operatorname{Expand}$** usado en la construcción y en la reconstrucción, **incluso si no se aplicó suavizado gaussiano al crear la pirámide gaussiana**. Las pirámides se emplean en ***image blending*** (mezclando dos pirámides laplacianas $L_A$ y $L_B$ con los pesos de la pirámide gaussiana $G_R$ de una máscara $R$: $L(i, j) = G_R(i, j)L_A(i, j) + (1 - G_R(i, j))L_B(i, j)$), en **compresión** (los detalles de $L_k$ se concentran cerca de $0$, reduciendo la entropía desde $7.57$ bits/píxel, frente al máximo teórico de $8$, hasta tasas como $1.58$ o $0.73$ bits/píxel tras cuantización) y en **imágenes híbridas** (Oliva, Torralba y Schyns, 2006), donde las altas frecuencias de una imagen dominan de cerca y las bajas de otra dominan de lejos.

**Dominio de Fourier 2D.** Según la **transformada de Fourier** (FT, *Fourier Transform*), cualquier imagen puede expresarse sin pérdida de información como suma de sinusoides 2D de distintas frecuencias espaciales, y recuperarse con la **IFT** (*Inverse Fourier Transform*, transformada inversa de Fourier). Para cada frecuencia $(u, v)$ (que en una imagen de $M$ columnas y $N$ filas equivale a $u/M$ y $v/N$ ciclos/píxel), el coeficiente complejo $F(u,v) = R(u,v) + j I(u,v) = A e^{j\varphi}$ contiene:

- **Magnitud** ($A = |F(u,v)|$): indica **cuánta energía** o contraste hay en esa frecuencia.
- **Fase** ($\varphi = \arctan(I(u,v)/R(u,v))$): guarda la **localización y estructura espacial** de la imagen (si se reconstruye con fase $0$ se pierde la forma; si se conserva la fase con magnitud constante a $1$ se reconocen los contornos; si se intercambian fase y magnitud entre dos imágenes, prevalece la estructura de aquella cuya fase se conservó).

Al centrar el espectro (`np.fft.fftshift`), el origen $(0, 0)$ corresponde al término **DC** (frecuencia cero, intensidad media de la imagen), las bajas frecuencias rodean al centro y las altas se alejan hacia los bordes (con simetría respecto al origen para imágenes reales). Las franjas periódicas en la imagen producen dos picos simétricos ($+f$ y $-f$) en dirección **perpendicular** a las franjas (franjas horizontales crean picos sobre el eje vertical), situados más lejos del centro cuanto más finas son las franjas.

El **Teorema de la Convolución** establece que la convolución en el espacio equivale a la multiplicación punto a punto en frecuencia (y viceversa). Esto permite filtrar kernels grandes con la **FFT** (*Fast Fourier Transform*, transformada rápida de Fourier; algoritmo rápido para la **DFT**, *Discrete Fourier Transform*, transformada discreta de Fourier; `cv2.filter2D` cambia a DFT desde aprox. $11\times 11$). Para evitar artefactos de convolución circular periódica al usar FFT, hay que aplicar ***zero-padding*** hasta al menos $(H + M - 1) \times (W + M - 1)$ para una imagen $H\times W$ y un filtro $M\times M$.

En frecuencia, la **FT de una gaussiana** de anchura $\sigma$ es otra gaussiana de anchura proporcional a $1/\sigma$: un suavizado más fuerte ($\sigma$ grande) estrecha la campana frecuencial alrededor del origen, atenuando las altas frecuencias lejanas al centro, pero **nunca las anula exactamente a cero**. Por el contrario, el ***box filter*** tiene bordes discontinuos en el espacio y su FT es una función $\operatorname{sinc}$ (producto de dos $\operatorname{sinc}$ en 2D), cuyos **lóbulos secundarios** dejan pasar oscilaciones y producen artefactos. Finalmente, **LoG** y **DoG** actúan como filtros **paso banda**: al restar dos gaussianas normalizadas (cuya componente DC es igual) se cancelan las bajas frecuencias, pasa un anillo de frecuencias intermedias y se atenúan las altas.

**Interpolación y remuestreo.** Al ampliar una imagen (*upsampling*) o calcular posiciones no enteras tras una transformación geométrica inversa (*resampling*), hace falta estimar valores entre muestras. OpenCV ofrece cuatro métodos en `cv2.resize`: **vecino más cercano** (*kernel* rectangular, produce bloques pixelados), **bilineal** (*kernel* triangular sobre $2\times 2$ vecinos), **bicúbica** ($4\times 4 = 16$ vecinos, más suave) y **Lanczos**. Tras insertar ceros en una rejilla ampliada $\times 2$, la interpolación bilineal equivale a convolucionar con el *kernel* separable $[1/2, 1, 1/2]^T [1/2, 1, 1/2]$:

$$\begin{bmatrix} 1/4 & 1/2 & 1/4 \\ 1/2 & 1 & 1/2 \\ 1/4 & 1/2 & 1/4 \end{bmatrix}.$$

De forma análoga, `cv2.pyrUp` expande insertando ceros (solo $1/4$ de las posiciones conservan valor), suaviza con gaussiana y multiplica por **$4$** para recuperar la intensidad media original (p. ej., $[100, 0; 0, 0]$ tiene media $25$, que por $4$ vuelve a $100$). Para **reducir** imágenes con `resize` se recomienda `INTER_AREA`, porque promedia áreas de píxeles; el vecino más cercano no hace *antialiasing*. Por último, interpolar una sola imagen no añade información real; para ganar detalle verdadero se requiere superresolución multiframe (ráfagas con desplazamientos subpíxel, como en *Google Pixel 3 Super Res Zoom*) o métodos aprendidos (como **ESRGAN**, *Enhanced Super-Resolution Generative Adversarial Networks*, redes generativas antagónicas de superresolución mejorada).

> **Para el examen**
>
> - **Pirámide gaussiana:** nivel $0$ es la imagen original ($L$ niveles $= L+1$ imágenes) y ocupa como máximo $4/3$ del tamaño original. Sin $G_0$ y sin laplaciana **no** se puede reconstruir la imagen original (`Examen 23-24`, P12).
> - **Pirámide laplaciana:** la reconstrucción inversa es **exacta ($\text{RMSE} = 0.0$)** siempre que coincida el operador $\operatorname{Expand}$, **incluso si no se aplicó suavizado gaussiano al crear la pirámide gaussiana** (`Examen 24-25`, P20; `Examen 25-26`, P5).
> - **Espectro de Fourier centrado:** $(0, 0)$ es el término **DC** (intensidad media); bajas frecuencias cerca del centro y altas lejos. Las franjas en la imagen generan dos picos simétricos **perpendiculares** a las franjas, más lejos del centro cuanto más finas son (`Examen 23-24`, P15).
> - La FT de una gaussiana de anchura $\sigma$ es otra gaussiana de anchura proporcional a $1/\sigma$: suavizar atenúa altas frecuencias lejanas al centro, pero **nunca las anula exactamente a cero** (`Examen 25-26`, P12).
> - **Interpolación bilineal** ($2\times 2$ vecinos) tras insertar ceros usa el *kernel* $[1/4, 1/2, 1/4;\ 1/2, 1, 1/2;\ 1/4, 1/2, 1/4]$ (`Examen 23-24`, P1). Para **reducir** se recomienda `INTER_AREA`; vecino más cercano no hace *antialiasing*.
