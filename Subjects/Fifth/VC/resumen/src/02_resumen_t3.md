# Resumen: Tema 3

## Tema 3.1: Aprendizaje Automático

- **Cuándo no aplicar ML (Abu-Mostafa et al., 2012):** si es ruido puro sin patrón, si hay fórmula matemática exacta o si no hay datos. Con etiquetas ruidosas/parciales sí aplica (*weakly supervised*).
- **Paradigmas:** supervisado, no supervisado, autosupervisado (supervisión extraída de los propios datos) y por refuerzo (política a partir de recompensas). Modelos **discriminativos** modelan $p(Y\mid X)$ o fronteras; **generativos** modelan $p(X, Y)$ o $p(X)$. **k-NN** no entrena pesos: memoriza los datos.
- **Linealidad:** un modelo es lineal si es lineal en los **pesos**, aunque transforme las entradas ($y = w_0 + w_1 x_1 + w_2 x_2^2$ es lineal; $y = w_2 w_1 x$ no lo es). La **regresión logística** es lineal porque su frontera $\mathbf{w}^T\mathbf{x}=0$ es lineal. El **sesgo** ($w_0$) desplaza la frontera fuera del origen.
- **Pérdida vs Métrica:** la pérdida se minimiza durante el entrenamiento (MSE en regresión; entropía cruzada binaria/categórica en clasificación); la métrica evalúa el modelo ($R^2$/MAE/RMSE o Accuracy/Precision/Recall/$F_1$). Con clases desbalanceadas, *accuracy* engaña.
- **Data snooping:** cualquier uso del conjunto de *test* para tomar decisiones (estandarizar antes de partir train/test, elegir modelo mirando $E_{\text{test}}$, visualizar todo el dataset para elegir algoritmo). Los parámetros de escalado se calculan **solo en train**.
- **Validación:** *hold-out* en conjuntos enormes (DL); *K-fold CV* en datos moderados; *nested CV* si además se ajustan hiperparámetros; *LOOCV* si hay muy pocos datos y el entrenamiento es barato.
- **Regularización:** *early stopping* (vigilando **validación**), *data augmentation* (que conserve etiquetas), $L_1$ (dispersión / pesos cero), $L_2$ (pesos pequeños), *dropout*, *batch norm*. En redes sobreparametrizadas aparece el **doble descenso profundo** (tras subir en la zona de interpolación, el error de test vuelve a bajar al crecer el modelo). En datos tabulares suelen ganar los árboles (*RF, XGBoost, LightGBM*) o modelos tabulares como TabPFN.

\vspace{0.4cm}

## Tema 3.2: Template Matching, Hough y Textura

### Template Matching

| Medida | Invariante a *offset* ($+\beta$) | Invariante a escala ($\times\alpha > 0$) | Notas de examen |
|---|---|---|---|
| Correlación simple $H\otimes F$ | No | No | Favorece zonas brillantes |
| *Template* media cero | Sí ($\sum t' = 0$) | No | Precomputar una sola vez |
| SSD | No | No | Se implementa con filtros lineales: $\sum H^2 - 2(H\otimes F) + (F^2\otimes \mathbf{1})$ |
| **NCC** (Pearson, `TM_CCOEFF_NORMED`) | Sí | Sí ($\alpha > 0$) | Acotada en $[-1, 1]$; si $\alpha < 0$, $\text{NCC} = -1$ (salvo signo de $\alpha$) |

Para buscar a varias escalas se construye una **pirámide gaussiana** de la imagen manteniendo el tamaño fijo de la plantilla (`3.2`, diapo. 42).

### Transformada de Hough

- **Rectas:** la parametrización $y = mx + c$ falla en rectas verticales ($m \to \infty$). La forma normal de Hesse $x\sin\theta - y\cos\theta + \rho = 0$ con $\theta \in [0, \pi)$ acota ambos parámetros; cada punto de borde vota por una **sinusoide**.
- **Circunferencias:** con radio $r$ conocido, acumulador 2D $A(a, b)$ (vota en circunferencia); con $r$ desconocido, acumulador 3D $A(a, b, r)$ (cada punto vota en un **cono**).
- **Hough Generalizada (GHT):** usa la $\phi$-table indexada por orientación del gradiente con pares $(r, \alpha)$ hacia un punto de referencia $(x_c, y_c)$. Tolerante a bordes rotos y oclusiones parciales. Dimensionalidad del acumulador:
  - Solo traslación: **2** $(x_c, y_c)$.
  - Con rotación y escalado uniforme: **4** $(x_c, y_c, \theta, s)$.
  - Con rotación y escalado no uniforme: **5** $(x_c, y_c, \theta, s_x, s_y)$.

### Textura

- **Bancos de filtros:** Leung-Malik (48 filtros: 18 de 1.ª derivada, 18 de 2.ª, LoG y gaussianas) o Gabor. Se resumen respuestas locales (media, máximo) en ventanas cuyo tamaño se estabiliza sin mezclar texturas vecinas.
- **Haralick (GLCM):** 14 estadísticos (13 por defecto en `mahotas`) calculados sobre la matriz de coocurrencia de niveles de gris normalizada, promediados en 4 direcciones ($0^\circ, 45^\circ, 90^\circ, 135^\circ$). **No** es un histograma.
- **LBP (Local Binary Patterns):** compara cada píxel con sus 8 vecinos ($2^8 = 256$ códigos) y construye un **histograma de 256 bins**. Rápido e invariante a cambios **monótonos** crecientes de nivel de gris, aunque sensible a ruido puntual.

\vspace{0.4cm}

## Tema 3.3: Puntos de Interés, BoW y Detección de Blobs

- **Detector vs Descriptor:** el detector localiza el *keypoint* y debe ser **covariante/equivariante** ($D(T(I)) \approx T(D(I))$); el descriptor resume la región y debe ser **invariante** ($f(T(I), T(p)) \approx f(I, p)$). Propiedades: saliencia, buena representación, repetibilidad, compacidad.
- **Bag of Visual Words (BoW):**
  1. Extracción local (selectiva por *keypoints* o densa uniforme en rejilla).
  2. Vocabulario visual (*codebook* de $K$ palabras) por *clustering* **no supervisado** (*k-means*).
  3. Histograma de frecuencias de longitud fija $K$ y ponderación **TF-IDF**:
     $$\text{TF-IDF}(w, I) = \frac{n_{wI}}{n_I}\log\left(\frac{N}{n_w}\right) \in [0, \log N]$$
  4. Comparación por similitud coseno o $\chi^2$ y clasificación (p. ej. SVM).
  - **Limitación principal:** suprime toda la **información espacial** (dificulta localizar objetos). **Spatial Pyramid Matching** concatena $1 + 4 + 16 = 21$ histogramas ($21K$ componentes) para recuperarla parcialmente.
- **Detección de blobs (LoG):** se usa la Laplaciana normalizada por escala $\sigma^2 \nabla^2 G$ para que los máximos no decaigan con $\sigma$. Un círculo binario de radio $r$ alcanza máxima respuesta cuando los ceros de la LoG coinciden con su borde: $\sigma = r/\sqrt{2}$ ($r = \sigma\sqrt{2}$). Se buscan extremos en $(x, y, \sigma)$ (implementable en pirámide gaussiana con ventana fija). La LoG es isotrópica, no asigna orientación.

\vspace{0.4cm}

## Tema 3.4: Harris y SIFT

- **Detector de Harris (1988):** analiza la variación de SSD ante pequeños desplazamientos $(u, v)$ mediante Taylor de primer orden: $E(u, v) \approx [u\ v]\,H\,[u\ v]^T$, donde $H = \sum_W w \begin{bmatrix} I_x^2 & I_x I_y \\ I_x I_y & I_y^2 \end{bmatrix}$ usa **primeras derivadas** (escala derivativa $\sigma_D$ e integración $\sigma_I$).
  - Los autovalores $(\lambda_1, \lambda_2)$ miden el cambio en las direcciones principales: ambos pequeños = plano; uno grande y uno pequeño = borde (incluidos bordes diagonales donde $I_x$ e $I_y$ son grandes pero alineados); ambos grandes = esquina. En la elipse de nivel $E=c$, el autovector de $\lambda_{\max}$ da el semieje **corto**.
  - Respuesta de Harris: $R = \det(H) - k\,\text{traza}(H)^2$ ($k \in [0.04, 0.06]$). Shi-Tomasi: $\min(\lambda_1, \lambda_2)$.
  - Es **fotométrico**, equivariante a **traslación y rotación**, pero **no a escala**.
- **SIFT (Lowe, 2004; Rey-Otero y Delbracio, 2014):**
  1. **Detección multiescala (DoG):** $\sigma_k = \sigma_0 2^{k/s}$ con $\sigma_0 = 1.6$ y $s = n_{\text{spo}} = 3$ escalas principales por octava ($6$ gaussianas $\to 5$ DoG $\to 3$ niveles centrales examinados contra **26 vecinos** en $3\times 3\times 3$). La *seed image* parte de $\sigma_{\text{in}} = 0.5$, amplía $\times 2$ ($\sigma \to 1.0$) y suaviza con $\sqrt{1.6^2 - 1.0^2} \approx 1.249$. Regla general de examen: *upsampling* $\times 2$ duplica $\sigma$, *downsampling* $/2$ divide $\sigma$ por 2, y los suavizados consecutivos suman varianzas ($\sigma_{\text{total}}^2 = \sum \sigma_i^2$).
  2. **Orientación:** histograma de **36 bins** ($10^\circ$) en la imagen gaussiana de escala $\sigma_k$ con peso gaussiano $\sigma_w = 1.5\sigma_k$; se crean *keypoints* adicionales para picos $\ge 80\%$ del máximo.
  3. **Descriptor (128D):** cuadrícula $4\times 4$ celdas $\times$ $8$ orientaciones con interpolación trilineal; normalización $L_2$, **clipping a 0.2** y renormalización $L_2$.
  - **Propiedades:** invariante a traslación, rotación y escala; **robusto** (no estrictamente invariante) a iluminación y cambios moderados de perspectiva ($<30^\circ\text{--}60^\circ$).
- **Descriptor basado en histogramas vs no-histogramas:** LBP, BoW, HOG y SIFT **sí** usan histogramas; **Haralick** y **Harris** **no** (`Examen 25-26`, P13).
