# Resumen: Tema 3

## Tema 3.1: Aprendizaje Automático

- **Cuándo no aplicar ML (Abu-Mostafa et al., 2012):** si es ruido puro sin patrón, si hay fórmula matemática exacta o si no hay datos. Con etiquetas ruidosas/parciales sí aplica (*weakly supervised*).
- **Paradigmas:** supervisado, no supervisado, autosupervisado (supervisión extraída de los propios datos) y por refuerzo (política a partir de recompensas). Modelos **discriminativos** modelan $p(Y\mid X)$ o fronteras; **generativos** modelan $p(X, Y)$ o $p(X)$. **k-NN (k-Nearest Neighbors, k vecinos más cercanos)** no entrena pesos: memoriza los datos.
- **Linealidad:** un modelo es lineal si es lineal en los **pesos**, aunque transforme las entradas ($y = w_0 + w_1 x_1 + w_2 x_2^2$ es lineal; $y = w_2 w_1 x$ no lo es). La **regresión logística** es lineal porque su frontera $\mathbf{w}^T\mathbf{x}=0$ es lineal. El **sesgo** ($w_0$) desplaza la frontera fuera del origen.
- **Pérdida vs Métrica:** la pérdida se minimiza durante el entrenamiento (MSE (Mean Squared Error, error cuadrático medio) en regresión; entropía cruzada binaria/categórica en clasificación); la métrica evalúa el modelo ($R^2$/MAE (Mean Absolute Error, error absoluto medio)/RMSE (Root Mean Squared Error, raíz del error cuadrático medio) o Accuracy/Precision/Recall/$F_1$). Con clases desbalanceadas, *accuracy* engaña.
- **Variables categóricas sin orden:** codificación *one-hot* (quiz 3.1, P27). Con **más datos de entrenamiento**, el error de entrenamiento sube y el de test baja (`Examen 25-26`, P10).
- **Data snooping:** cualquier uso del conjunto de *test* para tomar decisiones (estandarizar antes de partir train/test, elegir modelo mirando $E_{\text{test}}$, visualizar todo el dataset para elegir algoritmo). Los parámetros de escalado se calculan **solo en train**.
- **Validación:** *hold-out* en conjuntos enormes (DL (Deep Learning, aprendizaje profundo)); *K-fold CV (Cross-Validation, validación cruzada)* en datos moderados; *nested CV* si además se ajustan hiperparámetros; *LOOCV (Leave-One-Out Cross-Validation, validación cruzada leave-one-out)* si hay muy pocos datos y el entrenamiento es barato.
- **Regularización:** *early stopping* (vigilando **validación**), *data augmentation* (que conserve etiquetas), $L_1$ (dispersión / pesos cero), $L_2$ (pesos pequeños), *dropout* y reducir el tamaño de *batch* (quiz 4.2, P35). BatchNorm se usa sobre todo para acelerar el entrenamiento. En redes sobreparametrizadas aparece el **doble descenso profundo** (tras subir en la zona de interpolación, el error de test vuelve a bajar al crecer el modelo). En datos tabulares suelen ganar los árboles (*RF (Random Forest, bosque aleatorio), XGBoost, LightGBM*) o modelos tabulares como TabPFN.

\vspace{0.4cm}

## Tema 3.2: Template Matching, Hough y Textura

### Template Matching

| Medida | Invariante a *offset* ($+\beta$) | Invariante a escala ($\times\alpha > 0$) | Notas de examen |
|---|---|---|---|
| Correlación simple $H\otimes F$ | No | No | Favorece zonas brillantes |
| *Template* media cero | Sí ($\sum t' = 0$) | No | Precomputar una sola vez |
| SSD | No | No | Se implementa con filtros lineales: $\sum H^2 - 2(H\otimes F) + (F^2\otimes \mathbf{1})$ |
| **NCC** (Pearson, `TM_CCOEFF_NORMED`) | Sí | Sí ($\alpha > 0$) | Acotada en $[-1, 1]$; si $F = \alpha H + \beta$, $\text{NCC} = \alpha/|\alpha|$: $+1$ con $\alpha>0$ y $-1$ con $\alpha<0$ (`Examen 25-26`, P15) |

Para buscar a varias escalas se construye una **pirámide gaussiana** de la imagen manteniendo el tamaño fijo de la plantilla (`3.2`, diapo. 42).

### Transformada de Hough

- **Rectas:** la parametrización $y = mx + c$ falla en rectas verticales ($m \to \infty$). La forma normal de Hesse $x\sin\theta - y\cos\theta + \rho = 0$ con $\theta \in [0, \pi)$ acota ambos parámetros; cada punto de borde vota por una **sinusoide**.
- **Circunferencias:** con radio $r$ conocido, acumulador 2D $A(a, b)$ (vota en circunferencia); con $r$ desconocido, acumulador 3D $A(a, b, r)$ (cada punto vota en un **cono**).
- **Hough Generalizada (GHT (Generalized Hough Transform, transformada de Hough generalizada)):** usa la $\phi$-table indexada por orientación del gradiente con pares $(r, \alpha)$ hacia un punto de referencia $(x_c, y_c)$. Tolerante a bordes rotos y oclusiones parciales. Dimensionalidad del acumulador:
  - Solo traslación: **2** $(x_c, y_c)$.
  - Con rotación y escalado uniforme: **4** $(x_c, y_c, \theta, s)$.
  - Con rotación y escalado no uniforme: **5** $(x_c, y_c, \theta, s_x, s_y)$.

### Textura

- **Bancos de filtros:** Leung-Malik (48 filtros: 18 de 1.ª derivada, 18 de 2.ª, LoG (Laplacian of Gaussian, laplaciana de la gaussiana) y gaussianas) o Gabor. Se resumen respuestas locales (media, máximo) en ventanas cuyo tamaño se estabiliza sin mezclar texturas vecinas.
- **Haralick (GLCM (Gray Level Co-occurrence Matrix, matriz de coocurrencia de niveles de gris)):** 14 estadísticos (13 por defecto en `mahotas`) calculados sobre la matriz de coocurrencia de niveles de gris normalizada, promediados en 4 direcciones ($0^\circ, 45^\circ, 90^\circ, 135^\circ$). **No** es un histograma.
- **LBP (Local Binary Patterns, patrones binarios locales):** compara cada píxel con sus 8 vecinos ($2^8 = 256$ códigos) y construye un **histograma de 256 bins**. Rápido e invariante a cambios **monótonos** crecientes de nivel de gris, aunque sensible a ruido puntual.

\vspace{0.4cm}

## Tema 3.3: Puntos de Interés, BoW y Detección de Blobs

- **Detector vs Descriptor:** el detector localiza el *keypoint* y debe ser **covariante/equivariante** ($D(T(I)) \approx T(D(I))$); el descriptor resume la región y debe ser **invariante** ($f(T(I), T(p)) \approx f(I, p)$). Propiedades: saliencia, buena representación, repetibilidad, compacidad.
- **Bag of Visual Words (BoW):**
  1. Extracción local (selectiva por *keypoints* o densa uniforme en rejilla).
  2. Vocabulario visual (*codebook* de $K$ palabras) por *clustering* **no supervisado** (*k-means*).
  3. Histograma de frecuencias de longitud fija $K$ y ponderación **TF-IDF (Term Frequency-Inverse Document Frequency, frecuencia de término por frecuencia inversa de documento)**:
     $$\text{TF-IDF}(w, I) = \frac{n_{wI}}{n_I}\log\left(\frac{N}{n_w}\right) \in [0, \log N]$$
  4. Comparación por similitud coseno o $\chi^2$ y clasificación (p. ej. SVM (Support Vector Machine, máquina de vectores de soporte)).
  - **Limitación principal:** suprime toda la **información espacial** (dificulta localizar objetos). **Spatial Pyramid Matching** concatena $1 + 4 + 16 = 21$ histogramas ($21K$ componentes) para recuperarla parcialmente.
- **Detección de blobs (LoG):** se usa la Laplaciana normalizada por escala $\sigma^2 \nabla^2 G$ para que los máximos no decaigan con $\sigma$. Un círculo binario de radio $r$ alcanza máxima respuesta cuando los ceros de la LoG coinciden con su borde: $\sigma = r/\sqrt{2}$ ($r = \sigma\sqrt{2}$). Se buscan extremos en $(x, y, \sigma)$ (implementable en pirámide gaussiana con ventana fija). La LoG es isotrópica, no asigna orientación.

\vspace{0.4cm}

## Tema 3.4: Harris y SIFT

En este apartado se estudian dos algoritmos clásicos para encontrar puntos de interés: el detector de esquinas de Harris y SIFT, que además de detectar puntos los describe para poder emparejarlos entre imágenes. La idea común es buscar regiones distintivas, que se puedan localizar sin ambigüedad en otra imagen de la misma escena.

### Detector de Harris (Harris y Stephens, 1988)

**Por qué esquinas.** Una esquina se puede localizar con precisión porque la intensidad varía en varias direcciones a la vez. En una región homogénea ninguna dirección cambia nada, y en un borde la intensidad solo cambia al cruzarlo: si nos desplazamos a lo largo del borde no notamos la diferencia. Esta ambigüedad a lo largo del borde se conoce como **problema de apertura** (*aperture problem*).

**Lo que dicen las derivadas.** Harris trabaja con las derivadas de la imagen, $I_x$ e $I_y$, calculadas por ejemplo con Sobel. Las diapositivas lo muestran con cuatro casos sobre una imagen binaria (0 y 255), suponiendo que el patrón continúa fuera de la ventana de $3\times3$:

| Caso | $I_x$ | $I_y$ | Qué se observa en el vecindario |
|---|---|---|---|
| Borde vertical | $1020$ | $0$ | Todos los gradientes son horizontales, perpendiculares al borde |
| Borde horizontal | $0$ | $1020$ | Todos los gradientes son verticales |
| Borde diagonal | $765$ | $-765$ | Las dos derivadas son grandes, pero todos los gradientes apuntan en la misma dirección |
| Esquina | $765$ | $765$ | Los píxeles vecinos tienen gradientes en direcciones distintas (uno vertical, otro horizontal) |

La conclusión es que mirar un solo píxel no basta: el borde diagonal y la esquina dan valores parecidos. Lo que las distingue es la **variedad de orientaciones de los gradientes dentro de una ventana**.

**La matriz de segundos momentos.** Si se dibuja cada píxel de la ventana como un punto de coordenadas $(I_x, I_y)$, en una zona plana los puntos se agrupan cerca del origen, en un borde se alinean en una dirección y en una esquina se dispersan en varias. Esa nube se resume con la matriz $H$ de $2\times2$:

$$H = \sum_{W} w \begin{bmatrix} I_x^2 & I_x I_y \\ I_x I_y & I_y^2 \end{bmatrix}$$

Usa solo **primeras derivadas**. Intervienen dos escalas distintas que no deben confundirse: $\sigma_D$, la del filtro con el que se calculan $I_x$ e $I_y$, y $\sigma_I$, la de la ventana gaussiana $w$ con la que se suman los productos dentro de la ventana $W$ (los píxeles del centro pesan más).

**De dónde sale $H$.** Se mide cuánto cambia la ventana al desplazarla $(u, v)$ con el error SSD (*Sum of Squared Differences*, suma de diferencias al cuadrado). Calcularlo para muchos desplazamientos es caro, así que se aproxima con Taylor de primer orden, $I(x+u, y+v) \approx I(x,y) + I_x u + I_y v$. Las intensidades originales se cancelan y queda

$$E(u, v) \approx \sum_W (I_x u + I_y v)^2 = [u\ v]\, H\, [u\ v]^T,$$

válido para desplazamientos pequeños. Al dibujar $E(u,v)$ se ve la diferencia entre los tres casos: en una zona plana apenas crece, en un borde forma un valle (no crece a lo largo del borde) y en una esquina forma un cuenco que crece en todas las direcciones.

**Interpretación con autovalores.** Los autovectores de $H$ dan las direcciones principales en las que cambia $E$ y los autovalores $\lambda_1, \lambda_2$ miden cuánto cambia en cada una. $H$ nunca tiene autovalores negativos, porque $E$ es una suma de cuadrados.

- Ambos pequeños: región plana.
- Uno grande y otro pequeño: borde. Aquí entran también los bordes diagonales, en los que $I_x$ e $I_y$ son grandes pero están alineados.
- Ambos grandes: esquina. Lo importante es que incluso el menor sea grande, es decir, que el error crezca en cualquier dirección.

Las curvas de nivel $E(u,v) = c$ son elipses cuyos ejes siguen los autovectores. El autovector de $\lambda_{\max}$ da el **semieje corto**: en esa dirección basta un desplazamiento pequeño para alcanzar el mismo cambio $c$.

**Respuesta de Harris.** Para no calcular autovalores se usa que $\det(H) = \lambda_1\lambda_2$ y $\operatorname{traza}(H) = \lambda_1 + \lambda_2$:

$$R = \det(H) - k\,\operatorname{traza}(H)^2 = \lambda_1\lambda_2 - k(\lambda_1+\lambda_2)^2, \qquad k \in [0.04, 0.06]$$

$R$ es grande y positivo en esquinas, negativo en bordes y cercano a cero en zonas planas. La variante de Shi-Tomasi usa directamente $R = \min(\lambda_1, \lambda_2)$.

**El algoritmo completo.** Se calculan $I_x$ e $I_y$; se forman las imágenes $I_x^2$, $I_y^2$ e $I_x I_y$ y se suavizan con la gaussiana de integración; se calcula $R$ en cada píxel; se aplica un umbral y, por último, **supresión de no máximos**, que conserva solo los máximos locales para no detectar varias veces la misma esquina. El umbral y el tamaño de ventana dependen del problema.

**Propiedades.** Harris es un detector **fotométrico**, basado en gradientes de intensidad. Es **equivariante a traslación y a rotación**: si la imagen se desplaza o gira, las esquinas lo hacen con ella, porque la rotación gira $H$ sin alterar sus autovalores. **No lo es a escala**, porque usa una ventana de tamaño fijo: una esquina vista a una escala puede parecer un borde si se amplía la imagen. Esta limitación es la que motiva los detectores multiescala como SIFT. A diferencia de Harris, que trabaja con una ventana fija, el detector DoG de SIFT busca extremos en $(x, y, \sigma)$ y por eso elige la escala de cada punto.

> **Para el examen**
>
> - Que $I_x$ e $I_y$ sean grandes no basta para una esquina: un borde diagonal también lo cumple (`Examen 24-25`, P2).
> - Harris frente a DoG: ventana de escala fija frente a búsqueda en el espacio de escala.
> - El autovector de $\lambda_{\max}$ corresponde al semieje corto de la elipse $E = c$.

### SIFT (Lowe, 2004; Rey-Otero y Delbracio, 2014)

SIFT (*Scale-Invariant Feature Transform*, transformada de características invariante a escala) separa dos tareas: **detectar** dónde están los puntos característicos y **describir** su entorno para poder emparejarlos. Tiene tres etapas.

**1. Detección en el espacio de escala.** Se construye una pirámide gaussiana organizada en **octavas**: dentro de una octava todas las imágenes tienen la misma resolución y cada vez más suavizado; al pasar a la siguiente se reduce la resolución a la mitad.

- *Imagen inicial.* Se supone que la imagen de entrada ya trae un desenfoque de adquisición $\sigma_{\text{in}} = 0.5$ (es una hipótesis del modelo, no una medida). Se amplía $\times 2$ con interpolación bilineal; como $\sigma$ es una distancia y no un área, ese desenfoque pasa a valer $2 \cdot 0.5 = 1.0$ píxeles de la imagen ampliada. Para llegar al nivel base $\sigma_0 = 1.6$ no se aplica una gaussiana de 1.6, sino solo lo que falta, porque los suavizados sucesivos suman varianzas: $\sqrt{1.6^2 - 1.0^2} \approx 1.249$.
- *Niveles de la octava.* Con $s = n_{\text{spo}} = 3$ escalas principales por octava, las sigmas totales siguen $\sigma_k = \sigma_0\, 2^{k/s}$. Los filtros que se aplican entre imágenes consecutivas son las sigmas incrementales (aprox. 1.23, 1.55 y 1.95 en los primeros pasos), no las totales.
- *Paso de octava.* Al llegar a $2\sigma_0 = 3.2$ se submuestrea a la mitad. El suavizado no desaparece: cambia la unidad con la que se mide, así que en píxeles de la nueva octava vuelve a valer $3.2/2 = 1.6$. Por eso todas las octavas reutilizan los mismos filtros.
- *DoG.* Cada octava tiene **6 gaussianas**; restando las consecutivas se obtienen **5 DoG** (*Difference of Gaussians*, diferencia de gaussianas), que aproximan la laplaciana normalizada por escala y responden a estructuras tipo *blob*. Se examinan los **3 niveles centrales**, comparando cada píxel con sus **26 vecinos** en un cubo $3\times3\times3$ (posición y escala); las otras dos DoG solo aportan los vecinos de escala. Los extremos son candidatos: después se refina su posición y se descartan los de bajo contraste y los de respuesta de borde.
- *Por qué tres escalas por octava.* Lowe lo eligió experimentalmente, porque maximizaba la repetibilidad de los puntos; no es un óptimo universal.

**2. Orientación.** Alrededor de cada punto se calcula un histograma de orientaciones del gradiente con **36 intervalos** de $10^\circ$, sobre la imagen gaussiana de escala $\sigma_k$. Cada gradiente vota con su magnitud y con un peso gaussiano de $\sigma_w = 1.5\,\sigma_k$. El máximo del histograma da la orientación de referencia, y cada pico que alcance al menos el **80 %** del máximo crea otro *keypoint* con la misma posición y escala (si el máximo vale 100, sirve cualquier otro pico de 80 o más). Después se expresan posiciones y orientaciones respecto a esa referencia, lo que da la invariancia aproximada a la rotación.

**3. Descriptor (128D).** La región de soporte se escala con el punto: las posiciones se miden respecto al centro y normalizadas por su escala (una estructura a 6 píxeles con $\sigma = 2$ cae en la misma celda que a 12 píxeles con $\sigma = 4$). La región se divide en una cuadrícula de $4\times4$ celdas y en cada una se construye un histograma de **8 orientaciones**, con interpolación trilineal para que un gradiente no salte bruscamente de una celda o un intervalo a otro. Resultan $4 \cdot 4 \cdot 8 = 128$ componentes. Por último se normaliza en $L_2$ (compensa los cambios globales de contraste, que multiplican todas las magnitudes), se recortan las componentes a **0.2** (*clipping*, para que unos pocos gradientes muy intensos no dominen) y se vuelve a normalizar en $L_2$.

**Propiedades.** SIFT es invariante a traslación, rotación y escala, y **robusto**, aunque no estrictamente invariante, a cambios de iluminación y a cambios moderados de perspectiva (aprox. hasta $30^\circ$ a $60^\circ$). Con cambios de punto de vista muy grandes, la repetibilidad y la similitud de los descriptores bajan.

**Alternativas.** SURF acelera los cálculos; ORB y BRISK usan descriptores binarios; FAST es solo un detector y BRIEF y FREAK solo descriptores; KAZE construye el espacio de escala con difusión no lineal; HOG es un descriptor denso, muy usado para detectar peatones. Los métodos aprendidos (SuperPoint, R2D2, DISK) obtienen las características a partir de datos. No hay un método mejor en general: depende de las transformaciones esperadas, la precisión y el coste.

> **Para el examen**
>
> - *Upsampling* $\times 2$ duplica $\sigma$, *downsampling* $/2$ la divide por 2 y los suavizados consecutivos suman varianzas: $\sigma_{\text{total}}^2 = \sum \sigma_i^2$.
> - 6 gaussianas, 5 DoG, 3 niveles examinados, 26 vecinos; 36 intervalos y 80 % en la orientación; $4\times4\times8 = 128$ y *clipping* a 0.2 en el descriptor.
> - Descriptores con histogramas: LBP, BoW, HOG (*Histogram of Oriented Gradients*, histograma de gradientes orientados) y SIFT. **Sin** histogramas: Haralick y Harris (`Examen 25-26`, P13).
