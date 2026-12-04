# Resumen: Temas 1 y 2

## Tema 1: Concepto, Disciplinas y Vertientes

### Qué entra en el test

- **Problema inverso:** los gráficos por computador van de modelo 3D a imagen 2D (*forward model*); la visión por computador infiere estructura 3D, propiedades físicas y semántica a partir de imágenes 2D.
- **Niveles de procesado (Gonzalez y Woods, 2018):**
  - Bajo nivel: entrada imagen $\to$ salida imagen (filtrado, bordes, mejora de contraste).
  - Nivel medio: entrada imagen $\to$ atributos estructurados (esquinas, regiones, segmentación, *tracking*).
  - Alto nivel: interpretación semántica y razonamiento 3D (reconocimiento, pose, navegación).
- **Dos vertientes metodológicas (vistas en clase):**
  - **Geométrica:** proyección perspectiva, coordenadas homogéneas, homografías (matriz $3\times 3$ invertible $\det(H)\neq 0$ con 8 grados de libertad que relaciona vistas de un plano o cámara girando sin traslación), *Structure from Motion* (SfM) y *Bundle Adjustment* (a veces combinado con *Multiview Stereo*), RANSAC (Random Sample Consensus, consenso de muestra aleatoria).
  - **De aprendizaje (*data-driven*):** supervisado (*bounding boxes*, máscaras), autosupervisado (*self-supervised*, por ejemplo entrenando con secuencias de vídeo), *supervised fine-tuning*. Se apoya en conjuntos de datos grandes, como ImageNet.
- **Por qué es difícil:** pérdida de profundidad 3D $\to$ 2D, variabilidad fotométrica ($f = i \cdot r$), punto de vista, oclusiones y *clutter*, variabilidad intraclase.
- **Hitos:** Proyecto verano MIT 1966 (Minsky/Sussman), Canny (1986), SIFT (Scale-Invariant Feature Transform, transformada de características invariante a escala) (2004) / HOG (Histogram of Oriented Gradients, histograma de gradientes orientados) (2005), AlexNet (2012) y, después, los modelos de difusión.

### Trampas frecuentes

- Una **homografía** NO tiene 9 grados de libertad (es homogénea, se define salvo factor de escala $\implies$ **8 GDL (grados de libertad)**), su determinante es distinto de cero, y relaciona imágenes de una misma superficie plana o una cámara que **solo rota** (si hay traslación sobre escena 3D no plana, no basta una homografía; `Examen 23-24`, P7; `Examen 24-25`, P6; `Examen 25-26`, P2).
- Se estima con **4 correspondencias de puntos** (4 puntos en cada imagen: 8 ecuaciones para 8 incógnitas). **No conserva el paralelismo** ni las proporciones: solo garantiza que las rectas siguen siendo rectas (`Examen 24-25`, P6).
- Una **transformación afín** tiene última fila $[0, 0, 1]$, modela la traslación en las dos primeras filas de la **tercera columna** y tiene 6 GDL (`Examen 25-26`, P2).

\vspace{0.4cm}

## Tema 2: Representación, Filtrado, Bordes, Fourier y Pirámides

### Representación y normalización de color

- Modelo radiométrico: $f(x, y) = i(x, y)\cdot r(x, y)$. Conversión RGB (Red Green Blue, rojo verde azul) a gris: media ponderada con más peso al verde, $Y = 0.299 R + 0.587 G + 0.114 B$ (pesos que usa OpenCV en `cvtColor`; no vienen en las diapositivas).
- **Escalar RGB a $[0, 1]$ conservando el tono/relación entre canales:** escalar los 3 canales **conjuntamente** con mínimo global $0$ y máximo global $255$ ($I/255$). Escalar cada canal por su propio mínimo/máximo o media/desviación altera los colores (`Examen 24-25`, P3).
- Cámaras digitales convencionales de 1 CCD con patrón Bayer miden un solo canal (R, G o B) en cada fotosito; los otros dos se estiman por interpolación (*demosaicing*).

### Correlación frente a Convolución y Separabilidad

- **Correlación cruzada ($I \otimes h$):** desliza el kernel sin voltearlo. Sirve para buscar patrones (*template matching*). **No** es asociativa ni conmutativa.
- **Convolución ($I * h$):** voltea el kernel $180^\circ$ en ambos ejes antes de multiplicar. Es **conmutativa, asociativa y distributiva**, y **equivariante a traslación** (no a rotación general ni a escalado; `Examen 24-25`, P13). La **asociatividad** permite precomponer filtros ($K = K_1 * K_2$, por ejemplo derivada analítica de Gaussiana; `Examen 23-24`, P3). Si $M_1$ es $7\times 7$ y $M_2$ es $3\times 3$, $M_1 * M_2$ mide $(7+3-1)\times(7+3-1) = 9\times 9$.
- **Convolución a mano con stride 2 (`Examen 25-26`, P14):** imagen $5\times 5$ de filas $[0\,1\,1\,2\,1]$, $[2\,3\,3\,3\,1]$, $[5\,5\,5\,5\,1]$, $[6\,6\,6\,6\,1]$, $[6\,6\,6\,6\,6]$ y núcleo $[-1\,-2\,-1;\ 0\,0\,0;\ 1\,2\,1]$, sin padding y stride 2. Tamaño de salida $\lfloor (5-3)/2 \rfloor + 1 = 2$, es decir $2\times 2$. La convolución gira el núcleo $180^\circ$ y da $[-17\ -10;\ -4\ -8]$; la correlación (sin girar) da $[17\ 10;\ 4\ 8]$. Solo cambia el signo porque este núcleo es antisimétrico.
- **Derivada por correlación vs convolución:** al aplicar $\partial G/\partial x$ (kernel antisimétrico impar), ambas salidas tienen la **misma magnitud** y **signo opuesto**.
- **Separabilidad:** un kernel $M\times M$ es directamente separable en dos kernels 1D ($u v^T$) si y solo si su **rango matricial es 1** (`Examen 24-25`, P5). Reduce coste de $O(M^2)$ a $O(2M)$ por píxel. El filtro Gaussiano, el *box filter*, Sobel y el kernel bilineal $[1/2, 1, 1/2]^T[1/2, 1, 1/2]$ son directamente separables; el **Laplaciano** $3\times 3$ tiene rango $>1$ (es suma de dos filtros separables, no producto único; `Examen 25-26`, P16). Toda matriz admite descomposición SVD (Singular Value Decomposition, descomposición en valores singulares) como suma de productos externos de rango 1.

### Suavizado Gaussiano, Suma de Varianzas y Discretización

- **Composición de gaussianas:** $G_{\sigma_1} * G_{\sigma_2} = G_{\sqrt{\sigma_1^2 + \sigma_2^2}}$. Suavizar $N$ veces con $\sigma$ equivale a una sola gaussiana de $\sigma_{\text{eq}} = \sigma\sqrt{N}$ (`Examen 23-24`, P17: $N=3 \implies \sigma\sqrt{3}$).
- **Discretización a $\ge 3\sigma$:** para radio $k$, tamaño de kernel $T = 2k + 1$ con $k = \lceil 3\sigma \rceil$. Inversamente, un kernel $5\times 5$ ($k=2$) cubre $3\sigma = 2 \implies \sigma = 2/3$. Aplicado $10$ veces: $\sigma_{\text{eq}} = (2/3)\sqrt{10} \approx 2.11 \implies 3\sigma_{\text{eq}} \approx 6.32 \implies k = \lceil 6.32 \rceil = 7 \implies T = 15\times 15$ (`Examen 25-26`, P20).
- **Filtro de mediana:** no lineal, óptimo para ruido impulso (*sal y pimienta*), conserva bordes.
- **Umbralización de Otsu (1979):** busca el umbral $T^*$ que **maximiza la varianza entre clases** $\sigma_B^2(T)$ (equivalentemente, **minimiza la varianza intraclase** $\sigma_W^2(T)$).

### Gradientes, LoG y Detector de Canny

- **Derivadas direccionales:** $\partial I / \partial x$ detecta **bordes verticales**; $\partial I / \partial y$ detecta **bordes horizontales**. La magnitud $\|\nabla I\| = \sqrt{I_x^2 + I_y^2} \ge 0$ **nunca es negativa** y vale $\sim 0$ en regiones planas (`Examen 24-25`, P8).
- **Sharpening vs LoG (Laplacian of Gaussian, laplaciana de la gaussiana) vs Suavizado:** un filtro de suavizado tiene todos los pesos $\ge 0$ y suma $1$; un operador derivado (Sobel, LoG) suma $0$; un filtro de realce (*sharpening* = $\delta - \nabla^2$) tiene centro positivo dominante y suma $1$ (`Examen 23-24`, P5). Un perfil tipo campana positiva centrado en 0 con suma $> 1$ y cúspide angulosa tampoco es Gaussiano normalizado (`Examen 24-25`, P14).
- **Canny (1986):** tres criterios (baja tasa de error, localización exacta, respuesta única). Es un sistema **no lineal** porque tras suavizado gaussiano y cálculo de gradiente aplica: (1) **Supresión de no máximos (NMS)** a lo largo de la dirección del gradiente (perpendicular al borde) para dejar aristas de **1 píxel de grosor**; (2) **Histéresis** con dos umbrales $T_{\text{alto}}$ y $T_{\text{bajo}}$ para conectar bordes débiles a fuertes (`Examen 23-24`, P18; `Examen 24-25`, P16; `Examen 25-26`, P19). Reducir $T_{\text{bajo}}$ produce bordes **más continuos**; aumentar $\sigma$ produce bordes **más gruesos** (no más finos).

### Pirámides, Dominio de Fourier e Interpolación

- **Nyquist y aliasing:** se necesita $f_s > 2 f_{\max}$ ($>2$ muestras por ciclo). Sin prefiltrado paso bajo antes de submuestrear aparecen patrones de Moiré.
- **Pirámide gaussiana:** nivel $0$ es la imagen original ($L$ niveles = $L+1$ imágenes). Ocupa como máximo $4/3$ del tamaño original. Sin $G_0$ y sin laplaciana **no** se puede reconstruir la imagen original (`Examen 23-24`, P12).
- **Pirámide laplaciana:** $L_k = G_k - \text{Expand}(G_{k+1})$ (resta a cada nivel una versión más suavizada de ese mismo nivel; conserva altas frecuencias y comprime entropía). La reconstrucción inversa es **exacta ($\text{RMSE}=0.0$)** siempre que coincida el operador $\text{Expand}$, **incluso si no se aplicó suavizado gaussiano al crear la pirámide gaussiana** (`Examen 24-25`, P20; `Examen 25-26`, P5).
- **Fourier 2D:**
  - Convolución en espacio $\iff$ multiplicación punto a punto en frecuencia (Teorema de Convolución). Para convolución lineal con FFT (Fast Fourier Transform, transformada rápida de Fourier) sin artefactos circulares, *zero-padding* a $(H+M-1)\times(W+M-1)$.
  - Espectro centrado: el centro $(0,0)$ es el término **DC** (intensidad media); bajas frecuencias cerca del centro, altas lejos. Las franjas en la imagen generan dos picos simétricos **perpendiculares** a las franjas, más lejos del centro cuanto más finas son las franjas (`Examen 23-24`, P15).
  - La **fase** guarda la localización y estructura espacial; la magnitud solo cuánta energía hay por frecuencia.
  - FT (Fourier Transform, transformada de Fourier) de una gaussiana de anchura $\sigma$ es otra gaussiana de anchura proporcional a $1/\sigma$: suavizar atenúa altas frecuencias lejanas al centro, pero nunca las anula exactamente a cero (`Examen 25-26`, P12). FT de un *box filter* es una $\text{sinc}$ (lóbulos secundarios $\to$ artefactos). LoG y DoG (Difference of Gaussian, diferencia de gaussianas) son filtros **paso banda**.
- **Interpolación:** vecino más cercano (bloques), bilineal ($2\times 2$ vecinos; kernel $[1/4, 1/2, 1/4; 1/2, 1, 1/2; 1/4, 1/2, 1/4]$ tras insertar ceros; `Examen 23-24`, P1), bicúbica ($4\times 4 = 16$ vecinos) y Lanczos (las cuatro de `resize` en OpenCV). Para **reducir** se recomienda `INTER_AREA`, que promedia áreas; el vecino más cercano no hace *antialiasing*.
