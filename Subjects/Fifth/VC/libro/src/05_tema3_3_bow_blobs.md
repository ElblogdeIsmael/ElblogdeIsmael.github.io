## Tema 3.3: Puntos de Interés, Bag of Visual Words y Detección de Blobs

Este capítulo cubre el paso de características locales a representaciones globales de imagen y la detección de regiones circulares con selección automática de escala (`3.3.BoW_Blobs`, diapos. 1-3).

\vspace{0.4cm}

### 1. Puntos de Interés y Descriptores Locales

Una característica local (*local feature*) consta de dos elementos complementarios (`3.3`, diapos. 6-10; Szeliski, 2022, §7.1):

- **Punto de interés (*keypoint*):** indica *dónde* está el elemento saliente mediante coordenadas $(x, y)$ y, según el método, escala y orientación.
- **Descriptor:** vector numérico $\mathbf{x} \in \mathbb{R}^d$ que resume *cómo es* la apariencia visual del vecindario alrededor del *keypoint*.

Un mismo algoritmo puede actuar solo como detector (Harris, FAST (Features from Accelerated Segment Test, características del test de segmento acelerado), LoG (Laplacian of Gaussian, laplaciana de la gaussiana)), solo como descriptor (BRIEF (Binary Robust Independent Elementary Features, características elementales binarias robustas independientes), HOG (Histogram of Oriented Gradients, histograma de gradientes orientados), GLCM (Gray Level Co-occurrence Matrix, matriz de coocurrencia de niveles de gris)/LBP (Local Binary Patterns, patrones binarios locales)) o como detector y descriptor a la vez (SIFT (Scale-Invariant Feature Transform, transformada de características invariante a escala), SURF (Speeded Up Robust Features, características robustas aceleradas), ORB (Oriented FAST and Rotated BRIEF, FAST orientado y BRIEF rotado), KAZE, AKAZE (Accelerated KAZE, KAZE acelerado); `3.3`, diapo. 8).

El diseño de emparejamientos fiables exige dos propiedades distintas (`3.3`, diapos. 9-10):

- **Detector covariante (equivariante):** si la imagen sufre una transformación geométrica $T$, los puntos detectados deben desplazarse de manera coherente: $D(T(I)) \approx T(D(I))$. Garantiza la **repetibilidad** del detector.
- **Descriptor invariante:** el vector extraído en el punto transformado debe permanecer casi idéntico al original: $f(T(I), T(p)) \approx f(I, p)$. Permite reconocer correspondencias entre vistas distintas.

Una buena característica local reúne cuatro propiedades (`3.3`, diapo. 20): **saliencia** (contenido visual informativo), **representación bien definida**, **repetibilidad** entre vistas y **compacidad/eficiencia**.

En aplicaciones geométricas como la creación de panoramas (*image stitching*), el flujo consta de detección en cada imagen, extracción de descriptores, emparejamiento de pares candidatos y estimación robusta de la transformación geométrica con **RANSAC (Random Sample Consensus, consenso de muestra aleatoria)** para filtrar emparejamientos erróneos (*outliers*) y conservar únicamente los consistentes (*inliers*; `3.3`, diapos. 11-18).

\vspace{0.4cm}

### 2. El Modelo Bag of Visual Words (BoW)

Cuando extraemos descriptores locales como SIFT (vectores de 128 dimensiones), cada imagen produce un número variable de vectores, incompatible directamente con clasificadores clásicos que esperan una entrada de dimensión fija (`3.3`, diapo. 22). El modelo **Bag of Visual Words (BoVW / BoF)** resuelve esto adaptando la bolsa de palabras del procesamiento de texto (`3.3`, diapos. 23-55; Szeliski, 2022, §6.2.1; Forsyth y Ponce, 2012, §§16.1, 21.4).

\vspace{0.3cm}

#### Flujo Completo del Modelo BoW

1. **Extracción de características:** se obtienen descriptores locales en cada imagen mediante **muestreo selectivo** (puntos de interés, habitual en problemas geométricos) o **muestreo denso uniforme** sobre una rejilla multiescala con parches solapados (muy efectivo en reconocimiento y clasificación de escenas; ambos enfoques son complementarios; `3.3`, diapos. 33-34).
2. **Construcción del vocabulario visual (*codebook*):** se agrupan todos los descriptores del conjunto de entrenamiento mediante aprendizaje **no supervisado**, habitualmente **k-means**, en $K$ grupos (`3.3`, diapos. 35-41). Cada centroide define una **palabra visual (*codeword*)**, y $K$ fija la dimensión del descriptor final (p. ej., $\sim 2\text{K}$ en CIFAR-100 o $\sim 20\text{K}$ en ImageNet). Un $K$ muy pequeño pierde discriminación; un $K$ enorme sobreajusta y dispara el coste (`3.3`, diapo. 42).
3. **Codificación como histograma y ponderación TF-IDF (Term Frequency-Inverse Document Frequency, frecuencia de término por frecuencia inversa de documento):** cada descriptor de una imagen $I$ se asigna al centroide más cercano del *codebook* y se cuentan las frecuencias en un histograma de longitud $K$. Para reducir el peso de palabras visuales demasiado frecuentes en todo el corpus (equivalentes a artículos o preposiciones en texto), se aplica **TF-IDF** (`3.3`, diapo. 43; `Examen 24-25`, P18; `Examen 25-26`, P17):
   $$\text{TF-IDF}(w, I) = \underbrace{\frac{n_{wI}}{n_I}}_{\text{TF} \in [0, 1]} \cdot \underbrace{\log\left(\frac{N}{n_w}\right)}_{\text{IDF} \in [0, \log N]}$$
   donde $n_{wI}$ es el número de ocurrencias de la palabra visual $w$ en la imagen $I$, $n_I$ es el total de palabras visuales en $I$, $N$ es el total de imágenes del corpus y $n_w$ es el número de imágenes que contienen $w$. Por tanto, $\text{TF-IDF}(w, I) \in [0, \log N]$.
4. **Comparación y clasificación:** los histogramas de longitud fija $K$ se comparan mediante **similitud coseno** o **distancia $\chi^2$**, o alimentan un clasificador como una SVM (Support Vector Machine, máquina de vectores de soporte) (`3.3`, diapos. 44-45).

\vspace{0.3cm}

#### Limitación Principal y Spatial Pyramid Matching

La ventaja de BoW (Bag of Visual Words, bolsa de palabras visuales) es producir un vector compacto de longitud fija e insensible a pequeñas reordenaciones. Su **principal limitación** es que **descarta por completo la disposición espacial** de las palabras visuales: no distingue si una textura aparece arriba o abajo, lo que impide localizar objetos (`3.3`, diapo. 46; `Examen 23-24`, P11).

Para recuperar parte de esa estructura sin abandonar los histogramas, Lazebnik, Schmid y Ponce (CVPR 2006) propusieron **Spatial Pyramid Matching** (`3.3`, diapos. 47-51):

- Nivel 0: 1 histograma sobre toda la imagen ($1\times 1$).
- Nivel 1: 4 histogramas sobre una cuadrícula $2\times 2$.
- Nivel 2: 16 histogramas sobre una cuadrícula $4\times 4$.

Concatenando los tres niveles se obtienen $1 + 4 + 16 = 21$ histogramas, es decir, un vector de dimensión $21 K$. En la comparación se ponderan más las coincidencias en las celdas finas (nivel 2) que en las gruesas (nivel 0).

\vspace{0.4cm}

### 3. Detección de Blobs y Selección Automática de Escala

Un *blob* (mancha o borrón) es una región aproximadamente homogénea que contrasta con su entorno (clara sobre fondo oscuro u oscura sobre fondo claro; `3.3`, diapos. 52-53). Dado que los filtros responden con fuerza a estructuras semejantes a su propio perfil, el operador natural para detectar blobs es la **Laplaciana de la Gaussiana (LoG)** (`3.3`, diapos. 54-56; Lindeberg, 1998).

\vspace{0.3cm}

#### Normalización por Escala ($\sigma^2$)

La amplitud de la respuesta de las derivadas gaussianas decae al aumentar $\sigma$. Para que la magnitud sea comparable entre distintas escalas y permita seleccionar el tamaño óptimo del blob, Lindeberg (1998) demostró que cada derivada de orden $n$ debe multiplicarse por $\sigma^n$. Como la Laplaciana es una suma de segundas derivadas ($n=2$), la **Laplaciana normalizada por escala** es (`3.3`, diapos. 54-55):

$$\nabla^2_{\text{norm}} G(x, y; \sigma) = \sigma^2 \left( \frac{\partial^2 G}{\partial x^2} + \frac{\partial^2 G}{\partial y^2} \right)$$

Por la convención de signo habitual de la LoG, un blob claro sobre fondo oscuro genera un mínimo negativo en el centro, y un blob oscuro sobre fondo claro genera un máximo positivo. Para detectar ambos de forma uniforme, se buscan máximos locales en el espacio 3D de posición y escala $(x, y, \sigma)$ sobre el cuadrado $(\nabla^2_{\text{norm}} G * I)^2$ (o extremos con signo en LoG / su aproximación eficiente DoG (Difference of Gaussian, diferencia de gaussianas); `3.3`, diapos. 56, 68).

\vspace{0.3cm}

#### Escala Característica de un Círculo de Radio $r$

La **escala característica** es el valor de $\sigma$ donde la respuesta normalizada alcanza un extremo local respecto a la escala (`3.3`, diapos. 57-59; `Examen 24-25`, P15). Para un círculo binario ideal de radio $r$ centrado en el origen ($x^2 + y^2 = r^2$), la magnitud de respuesta en $(0, 0)$ es máxima cuando el anillo de cruces por cero de la LoG coincide exactamente con el contorno del círculo:

$$\nabla^2 G(x, y; \sigma) = \frac{1}{\pi\sigma^4} \left( \frac{x^2 + y^2}{2\sigma^2} - 1 \right) \exp\left(-\frac{x^2 + y^2}{2\sigma^2}\right) = 0$$

Anulando el factor entre paréntesis:

$$\frac{x^2 + y^2}{2\sigma^2} - 1 = 0 \implies x^2 + y^2 = 2\sigma^2$$

Igualando con $x^2 + y^2 = r^2$, se obtiene la relación exacta:

$$r^2 = 2\sigma^2 \implies \sigma = \frac{r}{\sqrt{2}}, \qquad r = \sigma \sqrt{2}$$

Bajo un escalado uniforme de la imagen, el cociente de las escalas características detectadas coincide con el factor de escala entre ambos objetos (`3.3`, diapo. 67). Para no convolucionar con kernels crecientes y costosos, se construye una **pirámide gaussiana** y se aplica un filtro de tamaño fijo sobre cada nivel reescalado, reescalando después las coordenadas y $\sigma$ al marco original (`3.3`, diapo. 80). Nótese también que la LoG es isotrópica, por lo que no asigna por sí sola una orientación a la región (`3.3`, diapo. 68).

\vspace{0.4cm}

### 4. Errores Frecuentes de Examen

- Invertir la fracción del término TF o IDF en `TF-IDF(w, I)`: TF es $n_{wI}/n_I \in [0, 1]$ e IDF es $\log(N/n_w) \in [0, \log N]$ (`Examen 24-25`, P18; `Examen 25-26`, P17).
- Afirmar que el aprendizaje del vocabulario en BoW es supervisado: *k-means* agrupa los descriptores sin usar las etiquetas de clase (`3.3`, diapo. 36; `Examen 23-24`, P11).
- Confundir $\sigma = r/\sqrt{2}$ con $\sigma = r\sqrt{2}$ al relacionar el radio de un círculo binario con la escala característica de la LoG (`3.3`, diapo. 59; `Examen 24-25`, P15).
- Pensar que una LoG asigna orientación al blob: al ser circularmente simétrica, carece de dirección preferente (`3.3`, diapo. 68).
